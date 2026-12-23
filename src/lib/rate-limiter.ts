import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// ============================================================================
// RATE LIMITING & SECURITY CONSTANTS
// ============================================================================

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes in production
export const DEV_RATE_LIMIT_WINDOW_MS = 15 * 1000; // 15 seconds in dev mode to allow rapid local test runs
export const MAX_REQUESTS_PER_WINDOW = 5; // 5 requests per window
export const DUPLICATE_WINDOW_MS = 60 * 1000; // 60 seconds

// Process-local fallback storage for local development
const ipRequestHistory = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

// Periodic in-memory garbage collection (unref so it doesn't block process exit)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, timestamps] of ipRequestHistory.entries()) {
      const active = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) {
        ipRequestHistory.delete(key);
      } else {
        ipRequestHistory.set(key, active);
      }
    }
    for (const [key, timestamp] of recentSubmissions.entries()) {
      if (now - timestamp > DUPLICATE_WINDOW_MS) {
        recentSubmissions.delete(key);
      }
    }
  }, 5 * 60 * 1000).unref();
}

// ============================================================================
// CLIENT IDENTIFIER & PROXY TRUST BOUNDARY
// ============================================================================

const IPV4_REGEX = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
const IPV6_REGEX = /^[0-9a-fA-F:]{2,39}$/;

export function sanitizeIp(rawIp: string | null | undefined): string | null {
  if (!rawIp || typeof rawIp !== "string") return null;
  const trimmed = rawIp.trim();
  if (trimmed.length < 3 || trimmed.length > 45) return null;
  if (IPV4_REGEX.test(trimmed) || IPV6_REGEX.test(trimmed)) {
    return trimmed;
  }
  return null;
}

export interface ClientResolution {
  identifier: string;
  clientIp: string;
  isTrustedProxy: boolean;
  source: string;
}

export interface RequestLike {
  headers: {
    get(name: string): string | null;
  };
}

/**
 * Resolves client identifier with hardened proxy trust boundaries.
 *
 * TRUST BOUNDARY RULES:
 * 1. On Vercel (process.env.VERCEL):
 *    - DO NOT automatically trust CF-Connecting-IP: an attacker connecting directly to Vercel
 *      can inject arbitrary CF-Connecting-IP headers to rotate rate-limit identities.
 *    - ONLY trust Vercel platform-controlled headers: x-vercel-forwarded-for, x-real-ip, or
 *      the leftmost IP from x-forwarded-for sanitized by Vercel's edge network.
 *    - If no valid platform IP is established, fallback to a shared conservative bucket ("vercel:unresolved-client").
 * 2. In unverified / direct environments (!process.env.VERCEL && TRUST_PROXY !== "true"):
 *    - Client-supplied headers (CF-Connecting-IP, X-Real-IP, X-Forwarded-For) are UNTRUSTED.
 *    - Any request attempting header spoofing is collapsed into "untrusted-proxy:direct-client"
 *      to ensure attackers cannot rotate fake IP headers to bypass rate limits.
 * 3. In verified reverse proxy environments (TRUST_PROXY === "true"):
 *    - Uses sanitized x-real-ip or leftmost x-forwarded-for.
 */
export function resolveClientIdentifier(req: RequestLike): ClientResolution {
  const isVercel = Boolean(process.env.VERCEL);
  const isExplicitTrustedProxy = process.env.TRUST_PROXY === "true";

  if (isVercel) {
    // Vercel platform-controlled headers ONLY (CF-Connecting-IP is deliberately NOT trusted on Vercel)
    const vercelForwarded = sanitizeIp(req.headers.get("x-vercel-forwarded-for"));
    const realIp = sanitizeIp(req.headers.get("x-real-ip"));
    const rawForwarded = req.headers.get("x-forwarded-for");
    const forwardedIp = rawForwarded ? sanitizeIp(rawForwarded.split(",")[0].trim()) : null;

    const resolved = vercelForwarded || realIp || forwardedIp;
    if (resolved) {
      return {
        identifier: `vercel:${resolved}`,
        clientIp: resolved,
        isTrustedProxy: true,
        source: vercelForwarded ? "x-vercel-forwarded-for" : realIp ? "x-real-ip" : "x-forwarded-for",
      };
    }

    // Conservative shared rate-limit bucket if Vercel edge did not provide valid IP
    return {
      identifier: "vercel:unresolved-client",
      clientIp: "127.0.0.1",
      isTrustedProxy: true,
      source: "vercel-unresolved-fallback",
    };
  }

  if (isExplicitTrustedProxy) {
    const realIp = sanitizeIp(req.headers.get("x-real-ip"));
    const rawForwarded = req.headers.get("x-forwarded-for");
    const forwardedIp = rawForwarded ? sanitizeIp(rawForwarded.split(",")[0].trim()) : null;
    const resolved = realIp || forwardedIp || "127.0.0.1";

    return {
      identifier: `trusted:${resolved}`,
      clientIp: resolved,
      isTrustedProxy: true,
      source: realIp ? "x-real-ip" : forwardedIp ? "x-forwarded-for" : "fallback",
    };
  }

  // Direct / Unverified environment:
  // Detect any client-injected headers. Do NOT trust them to create distinct rate-limit buckets.
  const hasInjectedHeaders = Boolean(
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")
  );

  return {
    identifier: hasInjectedHeaders ? "untrusted-proxy:direct-client" : "local:127.0.0.1",
    clientIp: "127.0.0.1",
    isTrustedProxy: false,
    source: hasInjectedHeaders ? "untrusted-headers-collapsed" : "direct-connection",
  };
}

// ============================================================================
// DISTRIBUTED RATE LIMITER (UPSTASH REDIS)
// ============================================================================

export function getDistributedLimiter(): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token || url.trim().length === 0 || token.trim().length === 0) {
    return null;
  }

  return new Ratelimit({
    redis: new Redis({
      url: url.trim(),
      token: token.trim(),
    }),
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS_PER_WINDOW, "10 m"),
    prefix: "portfolio:contact",
    analytics: false,
  });
}

export interface RateLimitCheckResult {
  allowed: boolean;
  status: number; // 200 (allowed), 429 (rate limited), 503 (fail closed)
  error?: string;
  limit?: number;
  remaining?: number;
  reset?: number;
  headers?: Record<string, string>;
}

/**
 * Checks rate limits according to strict environment rules:
 * - In Production (process.env.NODE_ENV === "production" || process.env.VERCEL):
 *   MANDATORY distributed rate limiting via Upstash Redis.
 *   DO NOT accept "x-verified-edge-waf" header or "EDGE_WAF_ENFORCED" env var as bypass proof.
 *   FAILS CLOSED with HTTP 503 if Upstash Redis is missing or unreachable.
 *   Zero database writes.
 * - In Local Development:
 *   Uses process-local in-memory sliding window limiter if Redis is not configured.
 */
export async function checkRateLimit(
  req: RequestLike,
  clientIdentifier: string,
  customLimiter?: Ratelimit | null
): Promise<RateLimitCheckResult> {
  const isProduction =
    process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

  const limiter = customLimiter !== undefined ? customLimiter : getDistributedLimiter();

  // Production Enforcement: Require Upstash Redis (No WAF bypass allowed)
  if (isProduction) {
    if (!limiter) {
      // FAIL CLOSED: Distributed protection is mandatory for production deployment
      return {
        allowed: false,
        status: 503,
        error:
          "Service temporarily unavailable. Required distributed rate limiting protection is not configured for production deployment.",
      };
    }

    try {
      const result = await limiter.limit(clientIdentifier);
      if (!result.success) {
        const retryAfter = Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));
        return {
          allowed: false,
          status: 429,
          error: "Too many messages sent. Please wait a few minutes before trying again.",
          limit: result.limit,
          remaining: result.remaining,
          reset: result.reset,
          headers: {
            "Retry-After": retryAfter.toString(),
            "X-RateLimit-Limit": result.limit.toString(),
            "X-RateLimit-Remaining": result.remaining.toString(),
            "X-RateLimit-Reset": result.reset.toString(),
          },
        };
      }
      return {
        allowed: true,
        status: 200,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
      };
    } catch (err) {
      // FAIL CLOSED: If Redis service is unreachable or errors out
      console.error(
        "[Security Architecture] Distributed rate limiter unreachable:",
        err instanceof Error ? err.message : "Service error"
      );
      return {
        allowed: false,
        status: 503,
        error:
          "Service temporarily unavailable. Anti-abuse verification service is currently unreachable.",
      };
    }
  }

  // Local Development Mode:
  // If Upstash credentials provided locally, use distributed limiter
  if (limiter) {
    try {
      const result = await limiter.limit(clientIdentifier);
      if (!result.success) {
        return {
          allowed: false,
          status: 429,
          error: "Too many messages sent. Please wait a few minutes before trying again.",
          limit: result.limit,
          remaining: result.remaining,
          reset: result.reset,
        };
      }
      return { allowed: true, status: 200 };
    } catch {
      // Fallback to in-memory on local Redis error
    }
  }

  // Local In-Memory Sliding Window Limiter
  const now = Date.now();
  const windowMs =
    process.env.NODE_ENV === "production" ? RATE_LIMIT_WINDOW_MS : DEV_RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipRequestHistory.get(clientIdentifier) || []).filter(
    (t) => now - t < windowMs
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      status: 429,
      error: "Too many messages sent. Please wait a few minutes before trying again.",
    };
  }

  return {
    allowed: true,
    status: 200,
  };
}

// ============================================================================
// DUPLICATE SUBMISSION CHECK & STATE RECORDING
// ============================================================================

export function checkDuplicateSubmission(submissionKey: string): boolean {
  const now = Date.now();
  const lastSubmitted = recentSubmissions.get(submissionKey);
  return Boolean(lastSubmitted && now - lastSubmitted < DUPLICATE_WINDOW_MS);
}

export function recordSuccessfulSubmission(
  clientIdentifier: string,
  submissionKey: string
): void {
  const now = Date.now();
  const windowMs =
    process.env.NODE_ENV === "production" ? RATE_LIMIT_WINDOW_MS : DEV_RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipRequestHistory.get(clientIdentifier) || []).filter(
    (t) => now - t < windowMs
  );
  timestamps.push(now);
  ipRequestHistory.set(clientIdentifier, timestamps);
  recentSubmissions.set(submissionKey, now);
}

// Utility to clear local memory maps during tests
export function _resetLocalRateLimitState(): void {
  ipRequestHistory.clear();
  recentSubmissions.clear();
}
