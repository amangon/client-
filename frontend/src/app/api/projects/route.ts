
import { NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const projectSchema = z.object({
  name: z.string().trim().min(1, "Project name is required"),
  description: z.string().optional(),
  techStack: z.string().optional(),
  githubUrl: z.string().optional(),
  status: z.enum([
    "PLANNING",
    "IN_PROGRESS",
    "ON_HOLD",
    "COMPLETED",
    "CANCELLED",
  ]).optional(),
  progress: z.number().min(0).max(100).optional(),
  deadline: z.string().optional().or(z.literal("")),
  clientId: z.string().uuid(),
});

export async function GET() {
  try {
    const projects = await db.orm.public.Project
      .orderBy((project) => project.createdAt.desc())
      .all();

    return NextResponse.json(projects);
  } catch (error) {
    console.error("GET projects failed:", error);

    return NextResponse.json(
      { error: "Unable to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Invalid project data",
        },
        { status: 400 }
      );
    }

    const project = await db.orm.public.Project.create({
      name: parsed.data.name,
      description: parsed.data.description || null,
      techStack: parsed.data.techStack || null,
      githubUrl: parsed.data.githubUrl || null,
      status: parsed.data.status ?? "PLANNING",
      progress: parsed.data.progress ?? 0,
      deadline: parsed.data.deadline
        ? new Date(parsed.data.deadline)
        : null,
      clientId: parsed.data.clientId,
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("POST project failed:", error);

    return NextResponse.json(
      { error: "Unable to create project" },
      { status: 500 }
    );
  }
}
