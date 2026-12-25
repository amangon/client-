
"use client";

import { useCallback, useEffect, useState } from "react";

type WebsiteStatus =
  | "DEVELOPMENT"
  | "LIVE"
  | "MAINTENANCE"
  | "OFFLINE";

type Website = {
  id: string;
  name: string;
  url: string;
  domain: string | null;
  hosting: string | null;
  status: WebsiteStatus;
  notes: string | null;
  clientId: string;
  createdAt: string;
  updatedAt: string;
};

type Client = {
  id: string;
  name: string;
};

type WebsiteForm = {
  name: string;
  url: string;
  domain: string;
  hosting: string;
  status: WebsiteStatus;
  notes: string;
  clientId: string;
};

const emptyForm: WebsiteForm = {
  name: "",
  url: "",
  domain: "",
  hosting: "",
  status: "DEVELOPMENT",
  notes: "",
  clientId: "",
};

const statuses: WebsiteStatus[] = [
  "DEVELOPMENT",
  "LIVE",
  "MAINTENANCE",
  "OFFLINE",
];

const statusColors: Record<WebsiteStatus, string> = {
  DEVELOPMENT: "bg-blue-100 text-blue-700",
  LIVE: "bg-green-100 text-green-700",
  MAINTENANCE: "bg-amber-100 text-amber-700",
  OFFLINE: "bg-red-100 text-red-700",
};

export default function WebsitesManager() {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<WebsiteForm>(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [websiteResponse, clientResponse] = await Promise.all([
        fetch("/api/websites"),
        fetch("/api/clients"),
      ]);

      if (!websiteResponse.ok) {
        throw new Error("Websites load nahi ho paaye.");
      }

      if (!clientResponse.ok) {
        throw new Error("Clients load nahi ho paaye.");
      }

      const websiteData = await websiteResponse.json();
      const clientData = await clientResponse.json();

      setWebsites(
        Array.isArray(websiteData)
          ? websiteData
          : websiteData.websites ?? []
      );

      setClients(
        Array.isArray(clientData)
          ? clientData
          : clientData.clients ?? []
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Data fetch karne mein error."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      clientId: clients[0]?.id ?? "",
    });
    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const openEdit = (website: Website) => {
    setEditingId(website.id);

    setForm({
      name: website.name,
      url: website.url,
      domain: website.domain ?? "",
      hosting: website.hosting ?? "",
      status: website.status,
      notes: website.notes ?? "",
      clientId: website.clientId,
    });

    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.clientId) {
      setError("Website ke liye client select karna zaroori hai.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        name: form.name.trim(),
        url: form.url.trim(),
        domain: form.domain || null,
        hosting: form.hosting || null,
        status: form.status,
        notes: form.notes || null,
        clientId: form.clientId,
      };

      const response = await fetch(
        editingId
          ? `/api/websites/${editingId}`
          : "/api/websites",
        {
          method: editingId ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Website save nahi hui.");
      }

      setModalOpen(false);
      setSuccess(
        editingId
          ? "Website updated successfully."
          : "Website created successfully."
      );

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Website save karne mein error."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        "Kya aap is website ko permanently delete karna chahte hain?"
      )
    ) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/websites/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Website delete nahi hui.");
      }

      setSuccess("Website deleted successfully.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Website delete karne mein error."
      );
    }
  };

  const filteredWebsites = websites.filter((website) => {
    const text = search.toLowerCase();

    const matchesSearch =
      website.name.toLowerCase().includes(text) ||
      website.url.toLowerCase().includes(text) ||
      (website.domain ?? "").toLowerCase().includes(text) ||
      (website.hosting ?? "").toLowerCase().includes(text);

    const matchesStatus =
      filterStatus === "ALL" || website.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getClientName = (clientId: string) =>
    clients.find((client) => client.id === clientId)?.name ??
    "Unknown Client";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Websites
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage client websites, hosting and deployment status.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
        >
          + Add Website
        </button>
      </div>

      {error && !modalOpen && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Total Websites" value={websites.length} />
        <StatCard
          label="Live"
          value={websites.filter((w) => w.status === "LIVE").length}
        />
        <StatCard
          label="Development"
          value={websites.filter((w) => w.status === "DEVELOPMENT").length}
        />
        <StatCard
          label="Maintenance"
          value={websites.filter((w) => w.status === "MAINTENANCE").length}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search website, domain or hosting..."
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-500"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
        >
          <option value="ALL">All Statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll("_", " ")}
            </option>
          ))}
        </select>

        <button
          onClick={() => void loadData()}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm hover:bg-slate-50"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading websites...
          </div>
        ) : filteredWebsites.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-semibold text-slate-700">
              No websites found
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Add a website or change your search.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Website</th>
                  <th className="px-5 py-4">Client</th>
                  <th className="px-5 py-4">Hosting</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredWebsites.map((website) => (
                  <tr key={website.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {website.name}
                      </p>
                      <a
                        href={website.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-xs text-blue-600 hover:underline"
                      >
                        {website.url}
                      </a>
                      {website.domain && (
                        <p className="mt-1 text-xs text-slate-400">
                          {website.domain}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {getClientName(website.clientId)}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {website.hosting || "Not specified"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusColors[website.status]
                        }`}
                      >
                        {website.status.replaceAll("_", " ")}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(website)}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-100"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => void handleDelete(website.id)}
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {editingId ? "Edit Website" : "Add Website"}
              </h2>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Website Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  placeholder="Client Business Website"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Website URL *
                </label>
                <input
                  required
                  type="url"
                  value={form.url}
                  onChange={(e) =>
                    setForm({ ...form, url: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  placeholder="https://example.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Client *
                </label>
                <select
                  required
                  value={form.clientId}
                  onChange={(e) =>
                    setForm({ ...form, clientId: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Domain
                  </label>
                  <input
                    value={form.domain}
                    onChange={(e) =>
                      setForm({ ...form, domain: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                    placeholder="example.com"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Hosting Provider
                  </label>
                  <input
                    value={form.hosting}
                    onChange={(e) =>
                      setForm({ ...form, hosting: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                    placeholder="Vercel, Hostinger, etc."
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as WebsiteStatus,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  placeholder="Website maintenance details..."
                />
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Website"
                    : "Add Website"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
