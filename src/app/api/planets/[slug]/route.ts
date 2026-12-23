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
        "Invalid planet slug format. Slugs must be alphanumeric and up to 100 characters.",
        "INVALID_SLUG_FORMAT",
        400
      );
    }

    const planet = await prisma.planet.findUnique({
      where: { slug: slug.toLowerCase() },
    });

    if (!planet) {
      return errorResponse(
        `Planet with slug '${slug}' not found.`,
        "NOT_FOUND",
        404
      );
    }

    return successResponse(planet);
  } catch (error) {
    return handleApiError(error);
  }
}
