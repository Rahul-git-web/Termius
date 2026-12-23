import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/api/response";
import {
  validateAllowedParams,
  parsePaginationParams,
  parseStringParam,
} from "@/lib/api/query";
import { Prisma } from "@prisma/client";

const ALLOWED_PARAMS = ["name", "nationality", "agency", "page", "limit"];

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

    const nationalityResult = parseStringParam(searchParams, "nationality", 100);
    if (!nationalityResult.success) {
      return errorResponse(nationalityResult.error, "INVALID_NATIONALITY_FILTER", 400);
    }

    const agencyResult = parseStringParam(searchParams, "agency", 100);
    if (!agencyResult.success) {
      return errorResponse(agencyResult.error, "INVALID_AGENCY_FILTER", 400);
    }

    // 4. Build Prisma where clause
    const where: Prisma.AstronautWhereInput = {};
    if (nameResult.value) {
      where.name = { contains: nameResult.value };
    }
    if (nationalityResult.value) {
      where.nationality = { contains: nationalityResult.value };
    }
    if (agencyResult.value) {
      where.agency = { contains: agencyResult.value };
    }

    // 5. Query database in transaction
    const [total, astronauts] = await prisma.$transaction([
      prisma.astronaut.count({ where }),
      prisma.astronaut.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: "asc" },
        include: {
          missions: {
            select: {
              assignmentRole: true,
              mission: {
                select: {
                  id: true,
                  slug: true,
                  name: true,
                  agency: true,
                  missionType: true,
                  status: true,
                  launchDate: true,
                  destination: true,
                },
              },
            },
          },
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return successResponse(astronauts, {
      page,
      limit,
      total,
      totalPages,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
