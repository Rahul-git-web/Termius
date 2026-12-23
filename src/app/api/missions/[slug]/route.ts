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
        "Invalid mission slug format. Slugs must be alphanumeric and up to 100 characters.",
        "INVALID_SLUG_FORMAT",
        400
      );
    }

    const mission = await prisma.spaceMission.findUnique({
      where: { slug: slug.toLowerCase() },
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
    });

    if (!mission) {
      return errorResponse(
        `Space mission with slug '${slug}' not found.`,
        "NOT_FOUND",
        404
      );
    }

    return successResponse(mission);
  } catch (error) {
    return handleApiError(error);
  }
}
