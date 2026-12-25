
"use client";

import { useEffect, useMemo, useState } from "react";
import type { Client, ClientStatus } from "@/types/client";

export default function ClientTable() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [editing, setEditing] = useState<Client | null>(null);
  const [deleting, setDeleting] = useState<Client | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadClients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/clients", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to load clients");
      }

      const data = await response.json();
      setClients(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadClients();
  }, []);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const query = search.toLowerCase();

      const matchesSearch =
        client.name.toLowerCase().includes(query) ||
        (client.email ?? "").toLowerCase().includes(query) ||
        (client.company ?? "").toLowerCase().includes(query) ||
        (client.phone ?? "").toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "ALL" || client.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [clients, search, statusFilter]);

  const updateClient = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!editing) return;

    const formData = new FormData(event.currentTarget);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      company: String(formData.get("company") ?? ""),
      businessType: String(formData.get("businessType") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    };

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`/api/clients/${editing.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Client update failed");
      }

      setClients((previous) =>
        previous.map((client) =>
          client.id === editing.id ? result : client
        )
      );

      setEditing(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  const removeClient = async () => {
    if (!deleting) return;

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`/api/clients/${deleting.id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Client delete failed");
      }

      setClients((previous) =>
        previous.filter((client) => client.id !== deleting.id)
      );

      setDeleting(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete failed"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Clients</h2>
          <p className="text-sm text-gray-500">
            {clients.length} total clients
          </p>
        </div>

        <button
          onClick={() => void loadClients()}
          className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          Refresh
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name, email, company or phone..."
          className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border px-4 py-3"
        >
          <option value="ALL">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="LEAD">Lead</option>
        </select>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-gray-500">
          Loading clients...
        </div>
      ) : filteredClients.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <h3 className="font-medium">No clients found</h3>
          <p className="mt-2 text-sm text-gray-500">
            Add a client or change your search filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Company</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id} className="border-t">
                  <td className="p-4">
                    <div className="font-medium">{client.name}</div>
                    <div className="text-gray-500">{client.email}</div>
                  </td>

                  <td className="p-4">{client.company || "—"}</td>
                  <td className="p-4">{client.phone || "—"}</td>

                  <td className="p-4">
                    <span className="rounded-full border border-violet-500/30 bg-violet-500/20 px-3 py-1 text-xs text-violet-300">
                      {client.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditing(client)}
                        className="rounded-md border border-white/10 px-3 py-1.5 text-white hover:bg-white/10"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => setDeleting(client)}
                        className="rounded-md border border-red-200 px-3 py-1.5 text-red-600 hover:bg-red-50"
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

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={updateClient}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-white/10 bg-[#111111] p-6 text-white shadow-xl"
          >
            <h3 className="text-xl font-semibold">Edit Client</h3>

            <input
              name="name"
              required
              defaultValue={editing.name}
              placeholder="Client name"
              className="w-full rounded-lg border p-3"
            />

            <input
              name="email"
              type="email"
              defaultValue={editing.email ?? ""}
              placeholder="Email"
              className="w-full rounded-lg border p-3"
            />

            <input
              name="phone"
              defaultValue={editing.phone ?? ""}
              placeholder="Phone"
              className="w-full rounded-lg border p-3"
            />

            <input
              name="company"
              defaultValue={editing.company ?? ""}
              placeholder="Company"
              className="w-full rounded-lg border p-3"
            />

            <input
              name="businessType"
              defaultValue={editing.businessType ?? ""}
              placeholder="Business type"
              className="w-full rounded-lg border p-3"
            />

            <textarea
              name="notes"
              defaultValue={editing.notes ?? ""}
              placeholder="Notes"
              className="w-full rounded-lg border p-3"
            />

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border px-4 py-2"
              >
                Cancel
              </button>

              <button
                disabled={saving}
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-[#111111] p-6 text-white shadow-xl">
            <h3 className="text-xl font-semibold">Delete Client?</h3>

            <p className="text-sm text-gray-600">
              Are you sure you want to delete {deleting.name}?
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleting(null)}
                className="rounded-lg border px-4 py-2"
              >
                Cancel
              </button>

              <button
                disabled={saving}
                onClick={() => void removeClient()}
                className="rounded-lg bg-red-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {saving ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
