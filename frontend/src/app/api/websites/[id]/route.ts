
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const websiteSchema = z.object({
  name: z.string().trim().min(1, "Website name is required"),
  url: z.string().trim().min(1, "Website URL is required"),
  domain: z.string().optional().nullable(),
  hosting: z.string().optional().nullable(),
  status: z.enum([
    "DEVELOPMENT",
    "LIVE",
    "MAINTENANCE",
    "OFFLINE",
  ]).optional(),
  notes: z.string().optional().nullable(),
});

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const website = await db.orm.public.Website.where({ id }).first();

    if (!website) {
      return NextResponse.json(
        { error: "Website not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ website });
  } catch (error) {
    console.error("GET website error:", error);

    return NextResponse.json(
      { error: "Failed to fetch website" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const validation = websiteSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const existing = await db.orm.public.Website.where({ id }).first();

    if (!existing) {
      return NextResponse.json(
        { error: "Website not found" },
        { status: 404 }
      );
    }

    const data = validation.data;

    const updated = await db.orm.public.Website.where({ id }).updateFirst({
      ...(data.name !== undefined && { name: data.name }),
      ...(data.url !== undefined && { url: data.url }),
      ...(data.domain !== undefined && { domain: data.domain || null }),
      ...(data.hosting !== undefined && { hosting: data.hosting || null }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.notes !== undefined && { notes: data.notes || null }),
    });

    return NextResponse.json({
      message: "Website updated successfully",
      website: updated,
    });
  } catch (error) {
    console.error("PATCH website error:", error);

    return NextResponse.json(
      { error: "Failed to update website" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const existing = await db.orm.public.Website.where({ id }).first();

    if (!existing) {
      return NextResponse.json(
        { error: "Website not found" },
        { status: 404 }
      );
    }

    await db.orm.public.Website.where({ id }).deleteFirst();

    return NextResponse.json({
      message: "Website deleted successfully",
      id,
    });
  } catch (error) {
    console.error("DELETE website error:", error);

    return NextResponse.json(
      { error: "Failed to delete website" },
      { status: 500 }
    );
  }
}

