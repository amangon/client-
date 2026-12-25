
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

export async function GET() {
  try {
    const clients = await db.orm.public.Client
      .orderBy((client) => client.createdAt.desc())
      .all();

    return NextResponse.json(clients);
  } catch (error) {
    console.error("GET clients failed:", error);
    return NextResponse.json(
      { error: "Unable to fetch clients" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = clientSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid client data" },
        { status: 400 }
      );
    }

    const client = await db.orm.public.Client.create({
      name: parsed.data.name,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      company: parsed.data.company || null,
      businessType: parsed.data.businessType || null,
      status: parsed.data.status ?? "ACTIVE",
      notes: parsed.data.notes || null,
    });

    return NextResponse.json(client, { status: 201 });
  } catch (error) {
    console.error("POST client failed:", error);
    return NextResponse.json(
      { error: "Unable to create client" },
      { status: 500 }
    );
  }
}
