import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/api/response";
import {
  validateAllowedParams,
  parsePaginationParams,
  parseStringParam,
} from "@/lib/api/query";
import { Prisma } from "@prisma/client";

const ALLOWED_PARAMS = ["name", "agency", "status", "page", "limit"];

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

    const agencyResult = parseStringParam(searchParams, "agency", 100);
    if (!agencyResult.success) {
      return errorResponse(agencyResult.error, "INVALID_AGENCY_FILTER", 400);
    }

    const statusResult = parseStringParam(searchParams, "status", 50);
    if (!statusResult.success) {
      return errorResponse(statusResult.error, "INVALID_STATUS_FILTER", 400);
    }

    // 4. Build Prisma where clause
    const where: Prisma.SpaceMissionWhereInput = {};
    if (nameResult.value) {
      where.name = { contains: nameResult.value };
    }
    if (agencyResult.value) {
      where.agency = { contains: agencyResult.value };
    }
    if (statusResult.value) {
      where.status = { equals: statusResult.value };
    }

    // 5. Query database in transaction
    const [total, missions] = await prisma.$transaction([
      prisma.spaceMission.count({ where }),
      prisma.spaceMission.findMany({
        where,
        skip,
        take: limit,
        orderBy: { launchDate: "desc" },
        include: {
          astronauts: {
            select: {
              assignmentRole: true,
              astronaut: {
                select: {
                  id: true,
                  slug: true,
                  name: true,
                  nationality: true,
                  agency: true,
                  role: true,
                  portraitPath: true,
                },
              },
            },
          },
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return successResponse(missions, {
      page,
      limit,
      total,
      totalPages,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
