
"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Settings2,
  UserRound,
  Building2,
  Bell,
  Palette,
  Database,
  Save,
  Loader2,
  CheckCircle2,
} from "lucide-react";

type AppSettings = {
  workspaceName: string;
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  businessName: string;
  timezone: string;
  accentColor: string;
  emailNotifications: boolean;
  dashboardAlerts: boolean;
};

const defaultSettings: AppSettings = {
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

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/settings", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Settings load nahi ho payi.");
        }

        const data = await response.json();

        setSettings({
          ...defaultSettings,
          ...data,
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Settings load karne mein error aaya."
        );
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function updateField<K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  }

  async function saveSettings() {
    setSaving(true);
    setSaved(false);
    setError("");

    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Settings save nahi hui.");
      }

      setSettings({
        ...defaultSettings,
        ...data,
      });

      setSaved(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Settings save karne mein error aaya."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center bg-black text-gray-400">
          <Loader2 className="mr-3 animate-spin" />
          Loading settings...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <main className="min-h-screen bg-black px-5 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
              ClientWorks / Preferences
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight">
              Settings
            </h1>

            <p className="mt-3 text-sm text-gray-400">
              Manage your workspace, profile and application preferences.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="space-y-6">
            {/* PROFILE */}
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <UserRound size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Admin Profile</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your workspace administrator information.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Admin Name"
                  value={settings.adminName}
                  onChange={(value) => updateField("adminName", value)}
                />

                <Field
                  label="Email Address"
                  type="email"
                  value={settings.adminEmail}
                  onChange={(value) => updateField("adminEmail", value)}
                />

                <Field
                  label="Phone Number"
                  value={settings.adminPhone}
                  onChange={(value) => updateField("adminPhone", value)}
                />
              </div>
            </section>

            {/* WORKSPACE */}
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <Building2 size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Workspace</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Customize your CRM workspace details.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Workspace Name"
                  value={settings.workspaceName}
                  onChange={(value) => updateField("workspaceName", value)}
                />

                <Field
                  label="Business Name"
                  value={settings.businessName}
                  onChange={(value) => updateField("businessName", value)}
                />

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Timezone
                  </label>

                  <select
                    value={settings.timezone}
                    onChange={(e) =>
                      updateField("timezone", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-violet-400/50"
                  >
                    <option value="Asia/Kolkata">India — Kolkata</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">New York</option>
                    <option value="Europe/London">London</option>
                  </select>
                </div>
              </div>
            </section>

            {/* APPEARANCE */}
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <Palette size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Appearance</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your current CRM theme preferences.
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm text-gray-400">
                  Accent Color
                </label>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => updateField("accentColor", "lavender")}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                      settings.accentColor === "lavender"
                        ? "border-violet-400/50 bg-violet-400/10"
                        : "border-white/10 bg-black"
                    }`}
                  >
                    <span className="h-4 w-4 rounded-full bg-violet-300" />
                    Lavender
                  </button>

                  <button
                    onClick={() => updateField("accentColor", "gray")}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                      settings.accentColor === "gray"
                        ? "border-gray-400/50 bg-gray-400/10"
                        : "border-white/10 bg-black"
                    }`}
                  >
                    <span className="h-4 w-4 rounded-full bg-gray-400" />
                    Graphite
                  </button>
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  Accent preference save hoti hai. Existing theme ke colors
                  automatically apply karne ke liye global theme integration
                  alag se required hai.
                </p>
              </div>
            </section>

            {/* NOTIFICATIONS */}
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <Bell size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Notifications</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Manage notification preferences.
                  </p>
                </div>
              </div>

              <Toggle
                title="Email Notifications"
                description="Preference for receiving email updates."
                checked={settings.emailNotifications}
                onChange={(value) =>
                  updateField("emailNotifications", value)
                }
              />

              <div className="my-5 border-t border-white/[0.06]" />

              <Toggle
                title="Dashboard Alerts"
                description="Show alerts and updates in your dashboard."
                checked={settings.dashboardAlerts}
                onChange={(value) =>
                  updateField("dashboardAlerts", value)
                }
              />

              <p className="mt-4 text-xs text-gray-500">
                These options store preferences only. Email sending and alert
                delivery require notification services.
              </p>
            </section>

            {/* DATABASE */}
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <Database size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Database</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    ClientWorks uses Neon PostgreSQL.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-black p-4">
                <div>
                  <p className="text-sm font-medium">Database Provider</p>
                  <p className="mt-1 text-xs text-gray-500">
                    PostgreSQL / Neon
                  </p>
                </div>

                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs text-violet-300">
                  Configured
                </span>
              </div>

              <p className="mt-3 text-xs text-gray-500">
                Provider label is static. Actual database connectivity is
                verified by your API routes.
              </p>
            </section>

            {/* SAVE */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101010] p-5">
              <div>
                {saved ? (
                  <p className="flex items-center gap-2 text-sm text-green-400">
                    <CheckCircle2 size={17} />
                    Settings saved successfully.
                  </p>
                ) : (
                  <p className="text-sm text-gray-400">
                    Save your changes to keep them after refresh.
                  </p>
                )}
              </div>

              <button
                onClick={saveSettings}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                {saving ? "Saving..." : "Save Settings"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-gray-400">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-400/50"
      />
    </div>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-5">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-violet-400" : "bg-gray-700"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}
