
import DashboardLayout from "@/components/layout/DashboardLayout";
import ProjectsManager from "@/components/projects/ProjectsManager";

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="page-enter min-h-screen w-full bg-black px-5 py-8 text-white sm:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
              Workspace / Management
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
              Projects
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Track projects, progress, deadlines and client work.
            </p>
          </div>

          <ProjectsManager />
        </div>
      </div>
    </DashboardLayout>
  );
}
