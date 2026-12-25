
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ClientTable from "@/components/clients/ClientTable";
import {
  Users,
  Globe,
  FolderKanban,
  Building2,
  ArrowUpRight,
  Loader2,
  RefreshCw,
  Plus,
  ChartNoAxesCombined,
} from "lucide-react";

type Client = {
  id: string;
  name: string;
  businessType?: string | null;
};

type Project = {
  id: string;
  name: string;
  status: string;
};

type Website = {
  id: string;
  name: string;
  status: string;
};

function getArray<T>(data: unknown, key: string): T[] {
  if (Array.isArray(data)) return data as T[];

  if (
    data &&
    typeof data === "object" &&
    key in data &&
    Array.isArray((data as Record<string, unknown>)[key])
  ) {
    return (data as Record<string, unknown>)[key] as T[];
  }

  return [];
}

export default function Dashboard() {
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [clientsResponse, projectsResponse, websitesResponse] =
        await Promise.all([
          fetch("/api/clients", { cache: "no-store" }),
          fetch("/api/projects", { cache: "no-store" }),
          fetch("/api/websites", { cache: "no-store" }),
        ]);

      if (
        !clientsResponse.ok ||
        !projectsResponse.ok ||
        !websitesResponse.ok
      ) {
        throw new Error("Database data load nahi ho paya.");
      }

      const [clientsData, projectsData, websitesData] =
        await Promise.all([
          clientsResponse.json(),
          projectsResponse.json(),
          websitesResponse.json(),
        ]);

      setClients(getArray<Client>(clientsData, "clients"));
      setProjects(getArray<Project>(projectsData, "projects"));
      setWebsites(getArray<Website>(websitesData, "websites"));
    } catch (err) {
      console.error("Dashboard API Error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Dashboard load karne mein error aaya."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const activeProjects = projects.filter(
    (project) => project.status === "IN_PROGRESS"
  ).length;

  const liveWebsites = websites.filter(
    (website) => website.status === "LIVE"
  ).length;

  const businessTypes = new Set(
    clients
      .map((client) => client.businessType?.trim())
      .filter(Boolean)
  ).size;

  const stats = [
    {
      title: "Total Clients",
      value: clients.length,
      icon: Users,
      href: "/clients",
      description: "Registered clients",
    },
    {
      title: "Total Websites",
      value: websites.length,
      icon: Globe,
      href: "/websites",
      description: "Managed websites",
    },
    {
      title: "Active Projects",
      value: activeProjects,
      icon: FolderKanban,
      href: "/projects",
      description: "Currently in progress",
    },
    {
      title: "Business Types",
      value: businessTypes,
      icon: Building2,
      href: "/clients",
      description: "Unique categories",
    },
  ];

  return (
    <DashboardLayout>
      <main className="page-enter min-h-screen bg-black px-5 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">

          {/* PREMIUM HERO */}
          <section className="relative mb-10 min-h-[400px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#080808] sm:min-h-[470px]">

            {/* Background decoration */}
            <div className="absolute inset-0">
              <div className="absolute right-0 top-0 h-full w-[65%] bg-gradient-to-l from-[#191919] via-[#101010] to-transparent" />

              <div className="absolute right-[20%] top-[-30%] h-[550px] w-[550px] rounded-full border border-white/[0.04]" />

              <div className="absolute right-[15%] top-[-15%] h-[450px] w-[450px] rounded-full border border-white/[0.05]" />

              <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            {/* Hero content */}
            <div className="relative z-10 flex min-h-[400px] items-center sm:min-h-[470px]">

              <div className="w-full px-7 py-12 sm:px-12 lg:w-[58%]">

                <div className="mb-7 flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-violet-400" />

                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gray-400">
                    ClientWorks / Workspace
                  </p>
                </div>

                <h1 className="max-w-[600px] text-[42px] font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-[60px] lg:text-[68px]">
                  YOUR CLIENT
                  <br />
                  <span className="text-gray-500">ECOSYSTEM.</span>
                </h1>

                <p className="mt-6 max-w-[390px] text-sm leading-7 text-gray-400 sm:text-base">
                  One workspace. Every client. All your projects and digital
                  business, managed in one place.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    href="/clients"
                    className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition duration-300 hover:bg-gray-200"
                  >
                    <Plus size={17} />
                    Add New Client
                    <ArrowUpRight
                      size={15}
                      className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-gray-300 transition hover:border-white/30 hover:bg-white/[0.04] hover:text-white"
                  >
                    Explore Projects
                  </Link>
                </div>

                <div className="mt-10 flex items-center gap-3">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>

                  <span className="text-xs tracking-wide text-gray-500">
                    Workspace Overview
                  </span>
                </div>
              </div>

              {/* Profile Image */}
              <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] sm:block">
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-transparent" />

                <img
                  src="/images/aman.png"
                  alt="ClientWorks Workspace Admin"
                  className="absolute bottom-0 right-0 h-[96%] w-full object-contain object-bottom transition duration-700 hover:scale-[1.02]"
                />

                <div className="absolute bottom-10 right-8 rounded-2xl border border-white/10 bg-black/70 px-5 py-4 backdrop-blur-xl">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                    Websites Live
                  </p>

                  <p className="mt-1 text-3xl font-semibold tracking-tight text-white">
                    {loading ? "—" : liveWebsites}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* DASHBOARD HEADER */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                ClientWorks / Overview
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Dashboard
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Live overview of your clients, projects and websites.
              </p>
            </div>

            <button
              onClick={loadDashboard}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-sm text-gray-300 transition hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh Data
            </button>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
              <button onClick={loadDashboard} className="ml-3 underline">
                Retry
              </button>
            </div>
          )}

          {/* LIVE DATABASE STATS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <Link
                  key={stat.title}
                  href={stat.href}
                  className="group rounded-2xl border border-white/10 bg-[#101010] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#161616]"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={22} className="text-gray-400" />

                    <ArrowUpRight
                      size={18}
                      className="text-gray-600 transition group-hover:text-white"
                    />
                  </div>

                  <p className="mt-6 text-sm text-gray-400">{stat.title}</p>

                  <div className="mt-2 text-4xl font-bold tracking-tight">
                    {loading ? (
                      <Loader2 className="animate-spin" size={28} />
                    ) : (
                      stat.value
                    )}
                  </div>

                  <p className="mt-3 text-xs text-gray-500">
                    {stat.description}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* CLIENT PORTFOLIO */}
          <div className="mt-10">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                  Database Records
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  Client Portfolio
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Actual clients saved in your database.
                </p>
              </div>

              <Link
                href="/clients"
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
              >
                View All Clients
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080808] p-4 sm:p-6">
              {loading ? (
                <div className="flex items-center justify-center gap-3 py-12 text-gray-400">
                  <Loader2 size={20} className="animate-spin" />
                  Loading database records...
                </div>
              ) : clients.length === 0 ? (
                <div className="py-12 text-center">
                  <Users size={35} className="mx-auto text-gray-600" />

                  <h3 className="mt-4 text-lg font-semibold">
                    No clients yet
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    Database mein abhi koi client record nahi hai.
                  </p>

                  <Link
                    href="/clients"
                    className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black"
                  >
                    Add Your First Client
                  </Link>
                </div>
              ) : (
                <ClientTable />
              )}
            </div>

            {/* PROJECTS AND WEBSITES */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href="/projects"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#101010] p-5 transition hover:bg-[#181818]"
              >
                <div>
                  <h3 className="font-semibold">Projects</h3>

                  <p className="mt-1 text-sm text-gray-400">
                    {loading
                      ? "Loading..."
                      : `${projects.length} database records`}
                  </p>
                </div>

                <ArrowUpRight size={20} className="text-gray-400" />
              </Link>

              <Link
                href="/websites"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#101010] p-5 transition hover:bg-[#181818]"
              >
                <div>
                  <h3 className="font-semibold">Websites</h3>

                  <p className="mt-1 text-sm text-gray-400">
                    {loading
                      ? "Loading..."
                      : `${liveWebsites} live of ${websites.length}`}
                  </p>
                </div>

                <ArrowUpRight size={20} className="text-gray-400" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
