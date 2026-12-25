
"use client";

import { useCallback, useEffect, useState } from "react";

type ProjectStatus =
  | "PLANNING"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

type Project = {
  id: string;
  name: string;
  description: string | null;
  techStack: string | null;
  githubUrl: string | null;
  status: ProjectStatus;
  progress: number;
  deadline: string | null;
  clientId: string;
  createdAt: string;
  updatedAt: string;
};

type ProjectForm = {
  name: string;
  description: string;
  techStack: string;
  githubUrl: string;
  status: ProjectStatus;
  progress: number;
  deadline: string;
  clientId: string;
};

const emptyForm: ProjectForm = {
  name: "",
  description: "",
  techStack: "",
  githubUrl: "",
  status: "PLANNING",
  progress: 0,
  deadline: "",
  clientId: "",
};

const statuses: ProjectStatus[] = [
  "PLANNING",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
];

const statusColors: Record<ProjectStatus, string> = {
  PLANNING: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  ON_HOLD: "bg-amber-100 text-amber-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<
    { id: string; name: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectForm>(emptyForm);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [projectResponse, clientResponse] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/clients"),
      ]);

      if (!projectResponse.ok) {
        throw new Error("Projects load nahi ho paaye.");
      }

      if (!clientResponse.ok) {
        throw new Error("Clients load nahi ho paaye.");
      }

      const projectData = await projectResponse.json();
      const clientData = await clientResponse.json();

      setProjects(
        Array.isArray(projectData)
          ? projectData
          : projectData.projects ?? []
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
          : "Data load karne mein error aaya."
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

  const openEdit = (project: Project) => {
    setEditingId(project.id);

    setForm({
      name: project.name,
      description: project.description ?? "",
      techStack: project.techStack ?? "",
      githubUrl: project.githubUrl ?? "",
      status: project.status,
      progress: project.progress,
      deadline: project.deadline
        ? project.deadline.slice(0, 10)
        : "",
      clientId: project.clientId,
    });

    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.clientId) {
      setError("Project ke liye client select karna zaroori hai.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        name: form.name.trim(),
        description: form.description || null,
        techStack: form.techStack || null,
        githubUrl: form.githubUrl || null,
        status: form.status,
        progress: Number(form.progress),
        deadline: form.deadline || null,
        clientId: form.clientId,
      };

      const response = await fetch(
        editingId
          ? `/api/projects/${editingId}`
          : "/api/projects",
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
        throw new Error(result.error || "Project save nahi hua.");
      }

      setModalOpen(false);
      setSuccess(
        editingId
          ? "Project successfully updated."
          : "Project successfully created."
      );

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Project save karne mein error."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Kya aap is project ko permanently delete karna chahte hain?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Project delete nahi hua.");
      }

      setSuccess("Project deleted successfully.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Project delete karne mein error."
      );
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      (project.description ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (project.techStack ?? "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "ALL" || project.status === filterStatus;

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
            Projects
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage projects, clients, progress and deadlines.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          + New Project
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

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Projects" value={projects.length} />
        <StatCard
          label="In Progress"
          value={projects.filter((p) => p.status === "IN_PROGRESS").length}
        />
        <StatCard
          label="Completed"
          value={projects.filter((p) => p.status === "COMPLETED").length}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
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
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium hover:bg-slate-50"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading projects...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-semibold text-slate-700">
              No projects found
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Create a project or change your search.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Project</th>
                  <th className="px-5 py-4">Client</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Progress</th>
                  <th className="px-5 py-4">Deadline</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {project.name}
                      </p>
                      <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                        {project.description || "No description"}
                      </p>
                      {project.techStack && (
                        <p className="mt-1 text-xs text-slate-400">
                          {project.techStack}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {getClientName(project.clientId)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusColors[project.status]
                        }`}
                      >
                        {project.status.replaceAll("_", " ")}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-slate-800"
                            style={{
                              width: `${project.progress}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-slate-600">
                          {project.progress}%
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {project.deadline
                        ? new Date(project.deadline).toLocaleDateString()
                        : "No deadline"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(project)}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-100"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => void handleDelete(project.id)}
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
                {editingId ? "Edit Project" : "Create Project"}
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
                  Project Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-500"
                  placeholder="Website redesign"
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

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  placeholder="Project details..."
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Tech Stack
                  </label>
                  <input
                    value={form.techStack}
                    onChange={(e) =>
                      setForm({ ...form, techStack: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                    placeholder="Next.js, PostgreSQL"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={form.githubUrl}
                    onChange={(e) =>
                      setForm({ ...form, githubUrl: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3"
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
                    Progress (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={form.progress}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        progress: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) =>
                      setForm({ ...form, deadline: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3"
                  />
                </div>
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
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium"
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
                    ? "Update Project"
                    : "Create Project"}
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
