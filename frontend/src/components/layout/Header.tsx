
"use client";

import { Search, Bell, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-black px-4 text-white sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Open menu"
          className="rounded-lg p-2 text-gray-400 hover:bg-white/10 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-white">
            ClientWorks
          </h2>
          <p className="hidden text-xs text-gray-400 sm:block">
            Manage your business workspace
          </p>
        </div>
      </div>

      <div className="hidden w-full max-w-md px-6 md:block">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            placeholder="Search clients, projects..."
            className="w-full rounded-xl border border-white/10 bg-[#111111] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/30 focus:ring-2 focus:ring-white/10"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-white" />
        </button>

        <div className="flex items-center gap-3 border-l border-white/10 pl-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
            CW
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">
              Workspace Admin
            </p>
            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
