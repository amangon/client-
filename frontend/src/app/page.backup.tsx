
"use client";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Image from "next/image";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Layers,
  Building2,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Eye,
  Pencil,
  Trash2,
  Monitor,
  BarChart3,
  Phone,
  ShoppingCart,
  Coffee,
  CreditCard,
  BriefcaseBusiness,
  SlidersHorizontal,
  TrendingUp,
  X,
} from "lucide-react";

type Client = {
  id: number;
  name: string;
  phone: string;
  type: string;
  website: string;
  github: string;
  status: "Live" | "Development" | "Maintenance";
};

const initialClients: Client[] = [
  {
    id: 1,
    name: "Ritika Medical Store",
    phone: "+91 98765 43210",
    type: "Medical Store",
    website: "ritikamedical.in",
    github: "ritika-medical",
    status: "Live",
  },
  {
    id: 2,
    name: "Coffee Culture Cafe",
    phone: "+91 87654 32109",
    type: "Cafe / Restaurant",
    website: "coffeeculture.in",
    github: "coffee-culture",
    status: "Live",
  },
  {
    id: 3,
    name: "Sharma Billing",
    phone: "+91 91234 56780",
    type: "Billing Software",
    website: "sharmabilling.com",
    github: "sharma-billing",
    status: "Development",
  },
  {
    id: 4,
    name: "Gonda Handicrafts",
    phone: "+91 99887 77665",
    type: "E-Commerce",
    website: "gondahandicrafts.in",
    github: "gonda-handicrafts",
    status: "Live",
  },
  {
    id: 5,
    name: "PixelPort Portfolio",
    phone: "+91 98712 33445",
    type: "Portfolio / Agency",
    website: "pixelport.in",
    github: "pixelport",
    status: "Maintenance",
  },
];

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Clients", icon: Users },
  { label: "Websites", icon: Monitor },
  { label: "Projects", icon: Layers },
  { label: "Business Types", icon: Building2 },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

const businessIcons: Record<string, typeof Building2> = {
  "Medical Store": Building2,
  "Cafe / Restaurant": Coffee,
  "Billing Software": CreditCard,
  "E-Commerce": ShoppingCart,
  "Portfolio / Agency": BriefcaseBusiness,
};

const stats = [
  { title: "Total Clients", value: "48", change: "+12%", icon: Users },
  { title: "Total Websites", value: "62", change: "+18%", icon: Monitor },
  { title: "Active Projects", value: "51", change: "+22%", icon: Layers },
  { title: "Business Types", value: "8", change: "", icon: Building2 },
];

export default function Home() {
  const [clients, setClients] = useState(initialClients);
  const [search, setSearch] = useState("");
  const [businessFilter, setBusinessFilter] = useState("All Business Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [showModal, setShowModal] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");

  const [newClient, setNewClient] = useState({
    name: "",
    phone: "",
    type: "Medical Store",
    website: "",
    github: "",
    status: "Development" as Client["status"],
  });

  const filteredClients = clients.filter((client) => {
    const query = search.toLowerCase();

    return (
      (client.name.toLowerCase().includes(query) ||
        client.phone.toLowerCase().includes(query) ||
        client.website.toLowerCase().includes(query) ||
        client.github.toLowerCase().includes(query)) &&
      (businessFilter === "All Business Types" ||
        client.type === businessFilter) &&
      (statusFilter === "All Status" || client.status === statusFilter)
    );
  });

  function addClient() {
    if (!newClient.name.trim()) {
      alert("Client name is required.");
      return;
    }

    setClients((prev) => [{ ...newClient, id: Date.now() }, ...prev]);

    setNewClient({
      name: "",
      phone: "",
      type: "Medical Store",
      website: "",
      github: "",
      status: "Development",
    });

    setShowModal(false);
  }

  function deleteClient(id: number) {
    if (window.confirm("Are you sure you want to delete this client?")) {
      setClients((prev) => prev.filter((client) => client.id !== id));
    }
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      {/* SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[210px] flex-col border-r border-white/10 bg-[#090909] lg:flex">
        <div className="flex h-[88px] items-center gap-3 border-b border-white/10 px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
            <Layers size={23} />
          </div>

          <div>
            <h2 className="text-sm font-bold">ClientWorks CRM</h2>
            <p className="mt-1 text-[10px] text-gray-500">
              Client & Website Manager
            </p>
          </div>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-5 text-[9px] font-semibold tracking-[0.3em] text-gray-500">
            WORKSPACE
          </p>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  onClick={() => setActiveNav(item.label)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-xs transition ${
                    activeNav === item.label
                      ? "bg-white font-semibold text-black"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="relative mb-3 h-[100px] overflow-hidden rounded-xl bg-gradient-to-br from-[#222] to-black">
            <div className="absolute -bottom-12 -right-5 h-36 w-36 rounded-full border border-white/10" />
            <div className="absolute bottom-3 left-3 text-[9px] tracking-[0.25em] text-gray-400">
              CLIENTWORKS
            </div>
          </div>
          <p className="text-xs font-medium">Manage with clarity.</p>
          <p className="mt-1 text-[10px] leading-4 text-gray-500">
            All clients & websites in one workspace.
          </p>
        </div>
      </aside>

      {/* MAIN */}
      <div className="lg:ml-[210px]">
        {/* HEADER */}
        <header className="flex h-[70px] items-center justify-between border-b border-white/10 px-6 lg:px-8">
          <div>
            <p className="text-[10px] text-gray-500">Workspace / Overview</p>
            <h2 className="mt-1 text-sm font-semibold">{activeNav}</h2>
          </div>

          <div className="flex items-center gap-5">
            <Search size={19} className="text-gray-400" />
            <div className="relative">
              <Bell size={19} className="text-gray-400" />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-white" />
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
              C
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="relative min-h-[350px] overflow-hidden bg-[#f7f7f7] text-black">
          <div className="absolute inset-0 bg-[#f7f7f7]" />

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1200 350"
            preserveAspectRatio="none"
          >
            <path
              d="M 170 350 C 430 290, 620 245, 850 180 S 1100 100, 1200 80"
              fill="none"
              stroke="#d5d5d5"
              strokeWidth="1.5"
            />
          </svg>

          {/* TRANSPARENT PORTRAIT */}
          <div className="absolute bottom-0 right-[-20px] h-full w-[58%] md:right-[2%] md:w-[48%]">
            <Image
              src="/images/aman.png"
              alt="Profile portrait"
              fill
              priority
              sizes="(max-width: 768px) 58vw, 48vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* HERO TEXT */}
          <div className="relative z-10 flex min-h-[350px] flex-col justify-center px-7 py-10 md:px-12">
            <p className="text-[10px] font-semibold tracking-[0.4em] text-gray-500">
              WELCOME BACK
            </p>

            <h1 className="mt-5 max-w-[480px] text-5xl font-black leading-[0.95] tracking-[-0.055em] md:text-6xl">
              YOUR CLIENT
              <br />
              ECOSYSTEM
            </h1>

            <p className="mt-5 max-w-[390px] text-sm leading-6 text-gray-600">
              Manage clients, websites, projects and business portfolios —
              all in one place.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-xs font-semibold text-white transition hover:bg-gray-800"
              >
                <Plus size={16} />
                Add Client
              </button>

              <button
                onClick={() => setActiveNav("Reports")}
                className="flex items-center gap-2 rounded-full border border-black/20 px-5 py-3 text-xs font-semibold transition hover:bg-black hover:text-white"
              >
                View Reports
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          <div className="absolute bottom-10 right-7 z-10 hidden text-black md:block">
            <div className="flex items-center gap-2">
              <TrendingUp size={19} />
              <span className="text-2xl font-bold">62</span>
            </div>
            <p className="text-xs">Websites Live</p>
          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 gap-4 px-6 py-7 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-white/10 bg-[#111111] p-5 transition hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <Icon size={22} className="text-gray-300" />

                  {stat.change && (
                    <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[9px] text-gray-300">
                      <TrendingUp size={11} />
                      {stat.change}
                    </span>
                  )}
                </div>

                <p className="mt-5 text-xs text-gray-400">{stat.title}</p>
                <h3 className="mt-1 text-4xl font-bold tracking-tight">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </section>

        {/* CLIENT PORTFOLIO */}
        <section className="px-6 pb-12 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[9px] font-semibold tracking-[0.35em] text-gray-500">
                CLIENT PORTFOLIO
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                ALL CLIENTS & WEBSITES
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Manage your digital business portfolio.
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-black transition hover:bg-gray-200"
            >
              <Plus size={16} />
              Add Client
            </button>
          </div>

          {/* SEARCH & FILTERS */}
          <div className="mb-5 flex flex-wrap gap-3">
            <div className="flex min-w-[220px] flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#111111] px-4 py-3">
              <Search size={17} className="text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by client name, phone, website or repo..."
                className="w-full bg-transparent text-xs outline-none placeholder:text-gray-500"
              />
            </div>

            <select
              value={businessFilter}
              onChange={(e) => setBusinessFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-xs text-gray-300 outline-none"
            >
              <option>All Business Types</option>
              {[...new Set(clients.map((client) => client.type))].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-xs text-gray-300 outline-none"
            >
              <option>All Status</option>
              <option>Live</option>
              <option>Development</option>
              <option>Maintenance</option>
            </select>

            <button className="rounded-xl border border-white/10 bg-[#111111] p-3 text-gray-400 hover:text-white">
              <SlidersHorizontal size={17} />
            </button>
          </div>

          {/* CLIENT TABLE */}
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[1000px] text-left text-xs">
              <thead className="border-b border-white/10 bg-[#151515] text-gray-400">
                <tr>
                  <th className="px-4 py-4">#</th>
                  <th className="px-4 py-4">Client Name</th>
                  <th className="px-4 py-4">Phone</th>
                  <th className="px-4 py-4">Business Type</th>
                  <th className="px-4 py-4">Website</th>
                  <th className="px-4 py-4">GitHub Repo</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredClients.map((client, index) => {
                  const BusinessIcon = businessIcons[client.type] || Building2;

                  return (
                    <tr
                      key={client.id}
                      className="border-b border-white/5 transition hover:bg-white/[0.035]"
                    >
                      <td className="px-4 py-4 text-gray-500">{index + 1}</td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dedede] text-[10px] font-bold text-black">
                            {client.name
                              .split(" ")
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <span className="whitespace-nowrap font-medium">
                            {client.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-gray-300">
                          <Phone size={13} />
                          {client.phone}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] text-gray-300">
                          <BusinessIcon size={13} />
                          {client.type}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <a
                          href={`https://${client.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 whitespace-nowrap text-gray-300 hover:text-white"
                        >
                          <ExternalLink size={13} />
                          {client.website}
                        </a>
                      </td>

                      <td className="px-4 py-4">
                        <a
                          href={`https://github.com/${client.github}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 whitespace-nowrap text-gray-300 hover:text-white"
                        >
                          <GitBranch size={14} />
                          {client.github}
                        </a>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[10px] ${
                            client.status === "Live"
                              ? "border-green-500/20 bg-green-500/10 text-green-400"
                              : client.status === "Development"
                                ? "border-purple-500/20 bg-purple-500/10 text-purple-400"
                                : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {client.status}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex gap-1.5">
                          <button
                            title="View"
                            className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                          >
                            <Eye size={14} />
                          </button>

                          <button
                            title="Edit"
                            className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                          >
                            <Pencil size={14} />
                          </button>

                          <button
                            title="Delete"
                            onClick={() => deleteClient(client.id)}
                            className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-400"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredClients.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No matching clients found.
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between text-[10px] text-gray-500">
            <span>Showing {filteredClients.length} clients</span>
            <span>CLIENTWORKS CRM · PORTFOLIO</span>
          </div>
        </section>
      </div>

      {/* ADD CLIENT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#111111] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[9px] tracking-[0.3em] text-gray-500">
                  CLIENT PORTFOLIO
                </p>
                <h2 className="mt-2 text-xl font-bold">Add New Client</h2>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                placeholder="Client / Business Name *"
                value={newClient.name}
                onChange={(e) =>
                  setNewClient({ ...newClient, name: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm outline-none focus:border-white/30"
              />

              <input
                placeholder="Phone Number"
                value={newClient.phone}
                onChange={(e) =>
                  setNewClient({ ...newClient, phone: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm outline-none focus:border-white/30"
              />

              <select
                value={newClient.type}
                onChange={(e) =>
                  setNewClient({ ...newClient, type: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm outline-none"
              >
                <option>Medical Store</option>
                <option>Cafe / Restaurant</option>
                <option>Billing Software</option>
                <option>E-Commerce</option>
                <option>Portfolio / Agency</option>
                <option>Education</option>
                <option>Travel</option>
                <option>Other</option>
              </select>

              <input
                placeholder="Website URL (e.g. example.com)"
                value={newClient.website}
                onChange={(e) =>
                  setNewClient({ ...newClient, website: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm outline-none focus:border-white/30"
              />

              <input
                placeholder="GitHub Repository Name"
                value={newClient.github}
                onChange={(e) =>
                  setNewClient({ ...newClient, github: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm outline-none focus:border-white/30"
              />

              <select
                value={newClient.status}
                onChange={(e) =>
                  setNewClient({
                    ...newClient,
                    status: e.target.value as Client["status"],
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm outline-none"
              >
                <option>Development</option>
                <option>Live</option>
                <option>Maintenance</option>
              </select>

              <button
                onClick={addClient}
                className="w-full rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
              >
                Save Client
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
