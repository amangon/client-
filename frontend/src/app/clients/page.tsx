"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ClientForm from "@/components/clients/ClientForm";
import ClientTable from "@/components/clients/ClientTable";

export default function ClientsPage() {
  const [showAddClient, setShowAddClient] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <DashboardLayout>
      <div className="page-enter min-h-screen w-full bg-black px-5 py-8 text-white sm:px-8">
        <div className="mx-auto w-full max-w-7xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
            Workspace / Management
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white">
            Clients
          </h1>

          <p className="mt-2 text-gray-400">
            Manage your clients, businesses and relationships.
          </p>
        </div>

        <button
          onClick={() => setShowAddClient(true)}
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          + Add Client
        </button>
      </div>

      {showAddClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#111111] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">
                Add New Client
              </h2>

              <button
                onClick={() => setShowAddClient(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <ClientForm
              onSuccess={() => {
                setShowAddClient(false);
                setRefreshKey((key) => key + 1);
              }}
              onCancel={() => setShowAddClient(false)}
            />
          </div>
        </div>
      )}

      {/* Existing Client Table / Manager */}
      <div key={refreshKey}>
        <ClientTable />
      </div>
        </div>
      </div>
    </DashboardLayout>
  );
}