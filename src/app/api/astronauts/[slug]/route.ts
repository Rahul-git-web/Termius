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
        "Invalid astronaut slug format. Slugs must be alphanumeric and up to 100 characters.",
        "INVALID_SLUG_FORMAT",
        400
      );
    }

    const astronaut = await prisma.astronaut.findUnique({
      where: { slug: slug.toLowerCase() },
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
    });

    if (!astronaut) {
      return errorResponse(
        `Astronaut with slug '${slug}' not found.`,
        "NOT_FOUND",
        404
      );
    }

    return successResponse(astronaut);
  } catch (error) {
    return handleApiError(error);
  }
}
