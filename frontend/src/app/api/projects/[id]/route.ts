
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const projectSchema = z.object({
  name: z.string().trim().min(1, "Project name is required"),
  description: z.string().optional().nullable(),
  techStack: z.string().optional().nullable(),
  githubUrl: z.string().optional().nullable(),
  status: z.enum([
    "PLANNING",
    "IN_PROGRESS",
    "ON_HOLD",
    "COMPLETED",
    "CANCELLED",
  ]).optional(),
  progress: z.number().min(0).max(100).optional(),
  deadline: z.string().optional().nullable(),
});

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const project = await db.orm.public.Project.where({ id }).first();

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ project });
  } catch (error) {
    console.error("GET project error:", error);

    return NextResponse.json(
      { error: "Failed to fetch project" },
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

    const validation = projectSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const existing = await db.orm.public.Project.where({ id }).first();

    if (!existing) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    const data = validation.data;

    const updated = await db.orm.public.Project.where({ id }).updateFirst({
      ...(data.name !== undefined && { name: data.name }),
      ...(data.description !== undefined && {
        description: data.description || null,
      }),
      ...(data.techStack !== undefined && {
        techStack: data.techStack || null,
      }),
      ...(data.githubUrl !== undefined && {
        githubUrl: data.githubUrl || null,
      }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.progress !== undefined && { progress: data.progress }),
      ...(data.deadline !== undefined && {
        deadline: data.deadline ? new Date(data.deadline) : null,
      }),
    });

    return NextResponse.json({
      message: "Project updated successfully",
      project: updated,
    });
  } catch (error) {
    console.error("PATCH project error:", error);

    return NextResponse.json(
      { error: "Failed to update project" },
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

    const existing = await db.orm.public.Project.where({ id }).first();

    if (!existing) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    await db.orm.public.Project.where({ id }).deleteFirst();

    return NextResponse.json({
      message: "Project deleted successfully",
      id,
    });
  } catch (error) {
    console.error("DELETE project error:", error);

    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
