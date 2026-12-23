import { NextResponse } from "next/server";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  pagination?: PaginationMeta;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

/**
 * Returns a standardized JSON success response.
 */
export function successResponse<T>(
  data: T,
  pagination?: PaginationMeta,
  status = 200
): NextResponse<ApiSuccessResponse<T>> {
  const body: ApiSuccessResponse<T> = {
    success: true,
    data,
    ...(pagination ? { pagination } : {}),
  };
  return NextResponse.json(body, {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

/**
 * Returns a standardized JSON error response.
 * Never exposes raw internal errors, stack traces, or credentials.
 */
export function errorResponse(
  message: string,
  code = "BAD_REQUEST",
  status = 400
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
      },
    },
    {
      status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
    }
  );
}

/**
 * Global safe error handler for API Route Handlers.
 */
export function handleApiError(error: unknown): NextResponse<ApiErrorResponse> {
  // Re-throw Next.js internal navigation and prerender control-flow errors
  if (
    error &&
    typeof error === "object" &&
    "digest" in error &&
    typeof (error as { digest: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_")
  ) {
    throw error;
  }

  console.error("[API Error]", error instanceof Error ? error.message : "Unknown error");
  return errorResponse(
    "An unexpected internal error occurred while processing the request.",
    "INTERNAL_SERVER_ERROR",
    500
  );
}
