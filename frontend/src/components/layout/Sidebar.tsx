
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Globe,
  Settings,
  ChevronRight,
  BriefcaseBusiness,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Websites", href: "/websites", icon: Globe },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-white/10 bg-black text-white">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
          <BriefcaseBusiness size={22} />
        </div>
        <div>
          <h1 className="text-lg font-bold">ClientWorks</h1>
          <p className="text-xs text-gray-400">Client Management CRM</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-white text-black shadow-lg"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={19} />
                  {item.name}
                </div>
                {isActive && <ChevronRight size={16} />}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400 transition hover:bg-white/10 hover:text-white"
        >
          <Settings size={19} />
          Settings
        </Link>

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#111111] p-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/20">
            <Image
              src="/images/aman.png"
              alt="Profile"
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              Workspace Admin
            </p>
            <p className="text-xs text-gray-400">
              ClientWorks CRM
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
