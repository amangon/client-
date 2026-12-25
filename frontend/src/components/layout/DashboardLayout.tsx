
"use client";

import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white">
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block">
        <Sidebar />
      </div>

      <div className="flex min-h-screen min-w-0 flex-col lg:pl-64">
        <Header />

        <main className="min-w-0 flex-1 bg-black p-0">
          {children}
        </main>
      </div>
    </div>
  );
}
