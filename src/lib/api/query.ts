/**
 * API Query Validation & Parsing Utilities
 * Provides strict validation, bounding, and sanitization for Route Handlers.
 */

export interface ParsedPagination {
  page: number;
  limit: number;
  skip: number;
}

export type PaginationResult =
  | { success: true; pagination: ParsedPagination }
  | { success: false; error: string };

export type SearchParamResult =
  | { success: true; value?: string }
  | { success: false; error: string };

/**
 * Validates that only allowed query parameters are present in the request.
 * Rejects unexpected or malicious parameters.
 */
export function validateAllowedParams(
  searchParams: URLSearchParams,
  allowed: string[]
): string | null {
  const allowedSet = new Set(allowed);
  for (const key of searchParams.keys()) {
    if (!allowedSet.has(key)) {
      return `Unknown query parameter: '${key}'. Allowed parameters are: ${allowed.join(", ")}`;
    }
  }
  return null;
}

/**
 * Parses and strictly bounds pagination parameters.
 * - page: integer >= 1 (default: 1)
 * - limit: integer between 1 and maxLimit (default: defaultLimit)
 */
export function parsePaginationParams(
  searchParams: URLSearchParams,
  defaultLimit = 10,
  maxLimit = 50
): PaginationResult {
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  let page = 1;
  let limit = defaultLimit;

  if (pageParam !== null) {
    if (!/^\d+$/.test(pageParam)) {
      return {
        success: false,
        error: `Parameter 'page' must be a positive integer. Received: '${pageParam}'`,
      };
    }
    page = parseInt(pageParam, 10);
    if (page < 1) {
      return {
        success: false,
        error: `Parameter 'page' must be greater than or equal to 1. Received: ${page}`,
      };
    }
  }

  if (limitParam !== null) {
    if (!/^\d+$/.test(limitParam)) {
      return {
        success: false,
        error: `Parameter 'limit' must be a positive integer. Received: '${limitParam}'`,
      };
    }
    limit = parseInt(limitParam, 10);
    if (limit < 1 || limit > maxLimit) {
      return {
        success: false,
        error: `Parameter 'limit' must be between 1 and ${maxLimit}. Received: ${limit}`,
      };
    }
  }

  const skip = (page - 1) * limit;

  return {
    success: true,
    pagination: {
      page,
      limit,
      skip,
    },
  };
}

/**
 * Parses and sanitizes a string query parameter (e.g. search term, category filter).
 * Enforces maximum string length to prevent memory exhaustion or DoS attacks.
 */
export function parseStringParam(
  searchParams: URLSearchParams,
  key: string,
  maxLength = 100
): SearchParamResult {
  const val = searchParams.get(key);
  if (val === null) {
    return { success: true, value: undefined };
  }

  const trimmed = val.trim();
  if (trimmed.length === 0) {
    return { success: true, value: undefined };
  }

  if (trimmed.length > maxLength) {
    return {
      success: false,
      error: `Parameter '${key}' exceeds maximum length of ${maxLength} characters.`,
    };
  }

  return { success: true, value: trimmed };
}

/**
 * Validates dynamic slug parameters.
 * Slug must be alphanumeric with dashes or underscores, between 1 and 100 characters.
 */
export function isValidSlug(slug: unknown): slug is string {
  if (typeof slug !== "string") return false;
  if (slug.length === 0 || slug.length > 100) return false;
  return /^[a-zA-Z0-9_-]+$/.test(slug);
}
