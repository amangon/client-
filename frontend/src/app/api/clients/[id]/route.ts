
import { NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const clientSchema = z.object({
  name: z.string().trim().min(1, "Client name is required"),
  email: z.email().optional().or(z.literal("")),
  phone: z.string().optional(),
  company: z.string().optional(),
  businessType: z.string().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "LEAD"]).optional(),
  notes: z.string().optional(),
});

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const client = await db.orm.public.Client
      .where({ id })
      .first();

    if (!client) {
      return NextResponse.json(
        { error: "Client not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(client);
  } catch (error) {
    console.error("GET client failed:", error);

    return NextResponse.json(
      { error: "Unable to fetch client" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const parsed = clientSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Invalid client data",
        },
        { status: 400 }
      );
    }

    const updated = await db.orm.public.Client
      .where({ id })
      .updateFirst({
        name: parsed.data.name,
        email: parsed.data.email || null,
        phone: parsed.data.phone || null,
        company: parsed.data.company || null,
        businessType: parsed.data.businessType || null,
        ...(parsed.data.status ? { status: parsed.data.status } : {}),
        notes: parsed.data.notes || null,
      });

    if (!updated) {
      return NextResponse.json(
        { error: "Client not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PATCH client failed:", error);

    return NextResponse.json(
      { error: "Unable to update client" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const deleted = await db.orm.public.Client
      .where({ id })
      .deleteFirst();

    if (!deleted) {
      return NextResponse.json(
        { error: "Client not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Client deleted successfully",
    });
  } catch (error) {
    console.error("DELETE client failed:", error);

    return NextResponse.json(
      { error: "Unable to delete client" },
      { status: 500 }
    );
  }
}
