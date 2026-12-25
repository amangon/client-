
import { NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const websiteSchema = z.object({
  name: z.string().trim().min(1, "Website name is required"),
  url: z.string().trim().min(1, "Website URL is required"),
  domain: z.string().optional(),
  hosting: z.string().optional(),
  status: z.enum([
    "DEVELOPMENT",
    "LIVE",
    "MAINTENANCE",
    "OFFLINE",
  ]).optional(),
  notes: z.string().optional(),
  clientId: z.string().uuid(),
});

export async function GET() {
  try {
    const websites = await db.orm.public.Website
      .orderBy((website) => website.createdAt.desc())
      .all();

    return NextResponse.json(websites);
  } catch (error) {
    console.error("GET websites failed:", error);

    return NextResponse.json(
      { error: "Unable to fetch websites" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = websiteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Invalid website data",
        },
        { status: 400 }
      );
    }

    const website = await db.orm.public.Website.create({
      name: parsed.data.name,
      url: parsed.data.url,
      domain: parsed.data.domain || null,
      hosting: parsed.data.hosting || null,
      status: parsed.data.status ?? "DEVELOPMENT",
      notes: parsed.data.notes || null,
      clientId: parsed.data.clientId,
    });

    return NextResponse.json(website, { status: 201 });
  } catch (error) {
    console.error("POST website failed:", error);

    return NextResponse.json(
      { error: "Unable to create website" },
      { status: 500 }
    );
  }
}
