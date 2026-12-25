import { NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const credentialUpdateSchema = z.object({
  label: z.string().trim().min(1, "Label/Service name is required"),
  username: z.string().trim().min(1, "ID / Username is required"),
  password: z.string().min(1, "Password is required"),
  url: z.string().optional(),
  notes: z.string().optional(),
});

type RouteContext = {
  params: Promise<{ id: string; credentialId: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id, credentialId } = await context.params;
    const body = await request.json();
    const parsed = credentialUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid credential data" },
        { status: 400 }
      );
    }

    const updated = await db.orm.public.ClientCredential
      .where({ id: credentialId, clientId: id })
      .updateFirst({
        label: parsed.data.label,
        username: parsed.data.username,
        password: parsed.data.password,
        url: parsed.data.url || null,
        notes: parsed.data.notes || null,
      });

    if (!updated) {
      return NextResponse.json(
        { error: "Credential not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PATCH credential failed:", error);
    return NextResponse.json(
      { error: "Unable to update credential" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id, credentialId } = await context.params;
    const deleted = await db.orm.public.ClientCredential
      .where({ id: credentialId, clientId: id })
      .deleteFirst();

    if (!deleted) {
      return NextResponse.json(
        { error: "Credential not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE credential failed:", error);
    return NextResponse.json(
      { error: "Unable to delete credential" },
      { status: 500 }
    );
  }
}
