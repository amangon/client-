"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Copy, Check, Plus, Trash2, KeyRound } from "lucide-react";

type Credential = {
  id: string;
  label: string;
  username: string;
  password: string;
  url?: string | null;
  notes?: string | null;
};

export default function ClientCredentials({ clientId }: { clientId: string }) {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [label, setLabel] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [url, setUrl] = useState("");
  const [notes, setNotes] = useState("");

  async function loadCredentials() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`/api/clients/${clientId}/credentials`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Unable to load credentials");
      const data = await res.json();
      setCredentials(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load credentials");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (clientId) void loadCredentials();
  }, [clientId]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (!label.trim() || !username.trim() || !password) {
      setError("Service/Label, ID/Username, and Password are required.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const res = await fetch(`/api/clients/${clientId}/credentials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          label: label.trim(),
          username: username.trim(),
          password,
          url: url.trim(),
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to save credential");

      setLabel("");
      setUsername("");
      setPassword("");
      setUrl("");
      setNotes("");
      setShowForm(false);
      await loadCredentials();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save credential");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(credId: string, credLabel: string) {
    if (!window.confirm(`Delete "${credLabel}" credentials?`)) return;
    try {
      const res = await fetch(`/api/clients/${clientId}/credentials/${credId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Unable to delete credential");
      setCredentials((prev) => prev.filter((c) => c.id !== credId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  function copyValue(key: string, value: string) {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <KeyRound className="h-5 w-5 text-violet-400" />
          <div>
            <h2 className="text-lg font-semibold text-white">
              IDs & Passwords
            </h2>
            <p className="text-xs text-gray-400">
              Store multiple login credentials (Hosting, Domain, Admin, etc.)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-700"
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Close" : "Add ID / Password"}
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 space-y-4 rounded-xl border border-white/10 bg-black/50 p-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                Service / Label *
              </label>
              <input
                type="text"
                required
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. Hostinger, WordPress, Gmail"
                className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                Login URL (optional)
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                ID / Username *
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@client.com"
                className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                Password *
              </label>
              <input
                type="text"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">
              Notes (optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="2FA backup, PIN, or extra info"
              className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-gray-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save Credential"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-gray-400">Loading credentials...</p>
      ) : credentials.length === 0 ? (
        <p className="text-sm text-gray-500">
          No IDs or passwords saved yet. Click &quot;Add ID / Password&quot; to add one.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {credentials.map((cred) => {
            const isVisible = !!visiblePasswords[cred.id];
            return (
              <div
                key={cred.id}
                className="rounded-xl border border-white/10 bg-black/50 p-4"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-white">{cred.label}</h3>
                    {cred.url && (
                      <a
                        href={cred.url.startsWith("http") ? cred.url : `https://${cred.url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-violet-400 hover:underline"
                      >
                        {cred.url}
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(cred.id, cred.label)}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-red-500/10 hover:text-red-400"
                    title="Delete credential"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-white/5 px-3 py-1.5">
                    <span className="truncate text-gray-300">
                      <span className="text-xs text-gray-500">ID: </span>
                      {cred.username}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyValue(`u-${cred.id}`, cred.username)}
                      className="text-gray-400 hover:text-white"
                      title="Copy ID"
                    >
                      {copiedKey === `u-${cred.id}` ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-lg bg-white/5 px-3 py-1.5">
                    <span className="truncate font-mono text-gray-300">
                      <span className="font-sans text-xs text-gray-500">Pass: </span>
                      {isVisible ? cred.password : "••••••••"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setVisiblePasswords((prev) => ({
                            ...prev,
                            [cred.id]: !prev[cred.id],
                          }))
                        }
                        className="text-gray-400 hover:text-white"
                        title={isVisible ? "Hide password" : "Show password"}
                      >
                        {isVisible ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyValue(`p-${cred.id}`, cred.password)}
                        className="text-gray-400 hover:text-white"
                        title="Copy password"
                      >
                        {copiedKey === `p-${cred.id}` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {cred.notes && (
                    <p className="text-xs text-gray-400">Note: {cred.notes}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
