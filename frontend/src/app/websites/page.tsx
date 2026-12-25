
import DashboardLayout from "@/components/layout/DashboardLayout";
import WebsitesManager from "@/components/websites/WebsitesManager";

export default function WebsitesPage() {
  return (
    <DashboardLayout>
      <div className="page-enter min-h-screen w-full bg-black px-5 py-8 text-white sm:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
              Workspace / Management
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
              Websites
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Manage client websites, domains, hosting and deployment status.
            </p>
          </div>

          <WebsitesManager />
        </div>
      </div>
    </DashboardLayout>
  );
}
