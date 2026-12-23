import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/api/response";
import {
  validateAllowedParams,
  parsePaginationParams,
  parseStringParam,
} from "@/lib/api/query";
import { Prisma } from "@prisma/client";

const ALLOWED_PARAMS = ["name", "type", "page", "limit"];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // 1. Whitelist query parameters
    const paramError = validateAllowedParams(searchParams, ALLOWED_PARAMS);
    if (paramError) {
      return errorResponse(paramError, "INVALID_QUERY_PARAMETER", 400);
    }

    // 2. Validate pagination
    const paginationResult = parsePaginationParams(searchParams, 10, 50);
    if (!paginationResult.success) {
      return errorResponse(paginationResult.error, "INVALID_PAGINATION", 400);
    }
    const { page, limit, skip } = paginationResult.pagination;

    // 3. Validate filters and search
    const nameResult = parseStringParam(searchParams, "name", 100);
    if (!nameResult.success) {
      return errorResponse(nameResult.error, "INVALID_SEARCH_TERM", 400);
    }

    const typeResult = parseStringParam(searchParams, "type", 60);
    if (!typeResult.success) {
      return errorResponse(typeResult.error, "INVALID_TYPE_FILTER", 400);
    }

    // 4. Build Prisma where clause
    const where: Prisma.PlanetWhereInput = {};
    if (nameResult.value) {
      where.name = { contains: nameResult.value };
    }
    if (typeResult.value) {
      where.type = { equals: typeResult.value };
    }

    // 5. Query database in transaction for data and total count
    const [total, planets] = await prisma.$transaction([
      prisma.planet.count({ where }),
      prisma.planet.findMany({
        where,
        skip,
        take: limit,
        orderBy: { distanceFromSun: "asc" },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return successResponse(planets, {
      page,
      limit,
      total,
      totalPages,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
