
"use client";

import { useCallback, useEffect, useState } from "react";
import type { Client } from "@/types/client";

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/clients", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch clients");
      }

      const data: Client[] = await response.json();
      setClients(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchClients();
  }, [fetchClients]);

  const addClient = useCallback(async (data: Partial<Client>) => {
    const response = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to create client");
    }

    setClients((prev) => [result, ...prev]);

    return result as Client;
  }, []);

  const updateClient = useCallback(
    async (id: string, data: Partial<Client>) => {
      const response = await fetch(`/api/clients/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update client");
      }

      setClients((prev) =>
        prev.map((client) =>
          client.id === id ? result : client
        )
      );

      return result as Client;
    },
    []
  );

  const deleteClient = useCallback(async (id: string) => {
    const response = await fetch(`/api/clients/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to delete client");
    }

    setClients((prev) =>
      prev.filter((client) => client.id !== id)
    );

    return true;
  }, []);

  return {
    clients,
    loading,
    error,
    addClient,
    updateClient,
    deleteClient,
    refreshClients: fetchClients,
  };
}
