import { NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const credentialSchema = z.object({
  label: z.string().trim().min(1, "Label/Service name is required"),
  username: z.string().trim().min(1, "ID / Username is required"),
  password: z.string().min(1, "Password is required"),
  url: z.string().optional(),
  notes: z.string().optional(),
});

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const credentials = await db.orm.public.ClientCredential
      .where({ clientId: id })
      .orderBy((c) => c.createdAt.desc())
      .all();

    return NextResponse.json(credentials);
  } catch (error) {
    console.error("GET credentials failed:", error);
    return NextResponse.json(
      { error: "Unable to fetch credentials" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = credentialSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid credential data" },
        { status: 400 }
      );
    }

    const credential = await db.orm.public.ClientCredential.create({
      label: parsed.data.label,
      username: parsed.data.username,
      password: parsed.data.password,
      url: parsed.data.url || null,
      notes: parsed.data.notes || null,
      clientId: id,
    });

    return NextResponse.json(credential, { status: 201 });
  } catch (error) {
    console.error("POST credential failed:", error);
    return NextResponse.json(
      { error: "Unable to create credential" },
      { status: 500 }
    );
  }
}
