
import { NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { z } from "zod";

const SETTINGS_ID = "default";

const settingsSchema = z.object({
  workspaceName: z.string().trim().min(1, "Workspace name is required"),
  adminName: z.string().trim().min(1, "Admin name is required"),
  adminEmail: z.email().or(z.literal("")),
  adminPhone: z.string(),
  businessName: z.string(),
  timezone: z.string().min(1, "Timezone is required"),
  accentColor: z.string().min(1, "Accent color is required"),
  emailNotifications: z.boolean(),
  dashboardAlerts: z.boolean(),
});

const defaultSettings = {
  id: SETTINGS_ID,
  workspaceName: "ClientWorks CRM",
  adminName: "Workspace Admin",
  adminEmail: "",
  adminPhone: "",
  businessName: "",
  timezone: "Asia/Kolkata",
  accentColor: "lavender",
  emailNotifications: true,
  dashboardAlerts: true,
};

export async function GET() {
  try {
    const settings = await db.orm.public.AppSettings
      .where({ id: SETTINGS_ID })
      .first();

    if (settings) {
      return NextResponse.json(settings);
    }

    const createdSettings = await db.orm.public.AppSettings.create(
      defaultSettings
    );

    return NextResponse.json(createdSettings);
  } catch (error) {
    console.error("GET SETTINGS ORIGINAL ERROR:", error);

    return NextResponse.json(
      {
        error: "Unable to fetch settings",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = settingsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Invalid settings data",
        },
        { status: 400 }
      );
    }

    const existingSettings = await db.orm.public.AppSettings
      .where({ id: SETTINGS_ID })
      .first();

    let updatedSettings;

    if (existingSettings) {
      updatedSettings = await db.orm.public.AppSettings
        .where({ id: SETTINGS_ID })
        .updateFirst({
          ...parsed.data,
        });
    } else {
      updatedSettings = await db.orm.public.AppSettings.create({
        id: SETTINGS_ID,
        ...parsed.data,
      });
    }

    return NextResponse.json(updatedSettings);
  } catch (error) {
    console.error("PATCH SETTINGS ORIGINAL ERROR:", error);

    return NextResponse.json(
      {
        error: "Unable to save settings",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
