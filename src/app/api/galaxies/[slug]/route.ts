import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, handleApiError } from "@/lib/api/response";
import { isValidSlug } from "@/lib/api/query";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      return errorResponse(
        "Invalid galaxy slug format. Slugs must be alphanumeric and up to 100 characters.",
        "INVALID_SLUG_FORMAT",
        400
      );
    }

    const galaxy = await prisma.galaxy.findUnique({
      where: { slug: slug.toLowerCase() },
    });

    if (!galaxy) {
      return errorResponse(
        `Galaxy with slug '${slug}' not found.`,
        "NOT_FOUND",
        404
      );
    }

    return successResponse(galaxy);
  } catch (error) {
    return handleApiError(error);
  }
}
