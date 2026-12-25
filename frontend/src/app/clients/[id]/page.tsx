
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ClientCredentials from "@/components/clients/ClientCredentials";
import type { Client } from "@/types/client";

type Props = {
  params: Promise<{ id: string }>;
};

export default function ClientDetailsPage({ params }: Props) {
  const router = useRouter();

  const [id, setId] = useState("");
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    params.then(({ id }) => {
      if (active) setId(id);
    });

    return () => {
      active = false;
    };
  }, [params]);

  useEffect(() => {
    if (!id) return;

    async function loadClient() {
      try {
        const response = await fetch(`/api/clients/${id}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Client not found");
        }

        setClient(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load client"
        );
      } finally {
        setLoading(false);
      }
    }

    void loadClient();
  }, [id]);

  async function handleDelete() {
    if (!client) return;

    const confirmed = window.confirm(
      `Delete client ${client.name}? This cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      const response = await fetch(`/api/clients/${client.id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Delete failed");
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete failed"
      );
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <main className="p-8">Loading client profile...</main>;
  }

  if (error || !client) {
    return (
      <main className="space-y-4 p-8">
        <p className="text-red-600">{error || "Client not found"}</p>
        <button
          onClick={() => router.back()}
          className="rounded-lg border px-4 py-2"
        >
          Go Back
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <button
        onClick={() => router.back()}
        className="text-sm text-gray-500 hover:text-gray-900"
      >
        ← Back
      </button>

      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#111111] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-gray-500">Client Profile</p>
          <h1 className="mt-2 text-3xl font-bold">{client.name}</h1>
          <p className="mt-2 text-gray-500">
            {client.company || "Independent Client"}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => router.push("/")}
            className="rounded-lg border px-4 py-2"
          >
            Back to Clients
          </button>

          <button
            disabled={deleting}
            onClick={() => void handleDelete()}
            className="rounded-lg bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete Client"}
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#111111] p-5 text-white">
          <p className="text-sm text-gray-500">Status</p>
          <p className="mt-2 font-semibold">{client.status}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111111] p-5 text-white">
          <p className="text-sm text-gray-500">Business Type</p>
          <p className="mt-2 font-semibold">
            {client.businessType || "Not specified"}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111111] p-5 text-white">
          <p className="text-sm text-gray-500">Created</p>
          <p className="mt-2 font-semibold">
            {new Date(client.createdAt).toLocaleDateString()}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white">
        <h2 className="text-xl font-semibold">Contact Information</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="mt-1">{client.email || "Not provided"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="mt-1">{client.phone || "Not provided"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Company</p>
            <p className="mt-1">{client.company || "Not provided"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Last Updated</p>
            <p className="mt-1">
              {new Date(client.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white">
        <h2 className="text-xl font-semibold">Client Notes</h2>
        <p className="mt-4 whitespace-pre-wrap text-gray-600">
          {client.notes || "No notes added yet."}
        </p>
      </section>

      <ClientCredentials clientId={client.id} />

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white">
          <h2 className="text-lg font-semibold">Projects</h2>
          <p className="mt-2 text-sm text-gray-500">
            Client projects will appear here after project management is connected.
          </p>
          <button
            onClick={() => router.push("/projects")}
            className="mt-4 rounded-lg border px-4 py-2"
          >
            View Projects
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white">
          <h2 className="text-lg font-semibold">Websites</h2>
          <p className="mt-2 text-sm text-gray-500">
            Client websites will appear here after website management is connected.
          </p>
          <button
            onClick={() => router.push("/websites")}
            className="mt-4 rounded-lg border px-4 py-2"
          >
            View Websites
          </button>
        </div>
      </section>
    </main>
  );
}
