
import type { ReactNode } from "react";

type DashboardRole = "admin" | "recruiter" | "student";

interface DashboardSkeletonProps {
  role: DashboardRole;
}

const Skeleton = ({
  className = "",
}: {
  className?: string;
}) => (
  <div
    className={`animate-pulse rounded-xl bg-slate-200/80 ${className}`}
    aria-hidden="true"
  />
);

const SidebarSkeleton = ({
  role,
}: {
  role: DashboardRole;
}) => {
  const navigation: Record<DashboardRole, string[]> = {
    admin: [
      "Dashboard",
      "Recruiter Approvals",
      "User Management",
      "Reports",
      "Analytics",
    ],
    recruiter: [
      "Dashboard",
      "Profile",
      "Jobs",
      "Applications",
      "Interviews",
      "AI Candidate Ranking",
    ],
    student: [
      "Dashboard",
      "Jobs",
      "Applications",
      "Profile",
      "Resume Intelligence",
      "Smart Job Match",
    ],
  };

  return (
    <aside className="hidden w-[280px] shrink-0 flex-col bg-slate-900 lg:flex xl:w-[340px]">
      {/* Branding */}
      <div className="border-b border-slate-700/60 px-7 py-7">
        <Skeleton className="h-8 w-28 bg-slate-700" />
        <Skeleton className="mt-3 h-3 w-48 bg-slate-700" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-4 px-5 py-6">
        {navigation[role].map((item) => (
          <div
            key={item}
            className="flex h-14 items-center gap-4 rounded-xl px-4"
          >
            <Skeleton className="h-5 w-5 bg-slate-700" />
            <Skeleton className="h-4 w-32 bg-slate-700" />
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-700/60 p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-5 w-5 bg-slate-700" />
          <Skeleton className="h-4 w-20 bg-slate-700" />
        </div>
      </div>
    </aside>
  );
};

const DashboardHeaderSkeleton = () => (
  <header className="flex min-h-[92px] items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
    <div className="space-y-2">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-4 w-64 max-w-[60vw]" />
    </div>

    <div className="flex items-center gap-4 sm:gap-6">
      <Skeleton className="h-7 w-7 rounded-full" />

      <div className="flex items-center gap-3">
        <Skeleton className="h-11 w-11 rounded-full" />
        <div className="hidden space-y-2 sm:block">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
    </div>
  </header>
);

const StatCardSkeleton = () => (
  <div className="flex min-h-[135px] items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="space-y-3">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-3 w-24" />
    </div>

    <Skeleton className="h-14 w-14 rounded-2xl" />
  </div>
);

const PanelSkeleton = ({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) => (
  <section
    className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
  >
    {children}
  </section>
);

// --------------------------------------------------
// ADMIN DASHBOARD
// --------------------------------------------------

const AdminDashboardSkeleton = () => (
  <div className="space-y-9">
    {/* Four statistics */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 2xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <StatCardSkeleton key={i} />
      ))}
    </div>

    {/* Pending approvals and placed students */}
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {[0, 1].map((i) => (
        <PanelSkeleton key={i} className="min-h-[158px]">
          <Skeleton className="h-5 w-52" />
          <Skeleton className="mt-6 h-10 w-16" />
        </PanelSkeleton>
      ))}
    </div>

    {/* Charts */}
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {[0, 1].map((i) => (
        <PanelSkeleton key={i} className="min-h-[380px]">
          <Skeleton className="h-6 w-52" />

          <div className="mt-10 flex h-64 items-end justify-around gap-5 px-4">
            {Array.from({ length: 7 }).map((_, j) => (
              <Skeleton
                key={j}
                className={`w-full max-w-12 ${
                  ["h-20", "h-32", "h-24", "h-44", "h-28", "h-36", "h-16"][j]
                }`}
              />
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-5">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-16" />
          </div>
        </PanelSkeleton>
      ))}
    </div>
  </div>
);

// --------------------------------------------------
// RECRUITER DASHBOARD
// --------------------------------------------------

const RecruiterDashboardSkeleton = () => (
  <div className="space-y-9">
    {/* Three statistics */}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <StatCardSkeleton key={i} />
      ))}
    </div>

    {/* Hiring pipeline and recent jobs */}
    <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
      {/* Hiring pipeline */}
      <PanelSkeleton className="min-h-[620px]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-44" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Donut chart placeholder */}
        <div className="flex flex-col items-center py-12">
          <Skeleton className="h-3 w-24" />

          <div className="
            mt-8 h-64 w-64 rounded-full
            border-[30px] border-slate-200
            border-l-violet-300 border-t-amber-300
            border-r-rose-300
          " />

          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-4 w-24" />
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
            >
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-6" />
            </div>
          ))}
        </div>
      </PanelSkeleton>

      {/* Recent jobs */}
      <PanelSkeleton className="min-h-[620px]">
        <Skeleton className="h-6 w-36" />

        <div className="mt-8 space-y-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-3">
                  <Skeleton className="h-5 w-44" />
                  <Skeleton className="h-4 w-28" />
                </div>
                <Skeleton className="h-11 w-16 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </PanelSkeleton>
    </div>
  </div>
);


const StudentDashboardSkeleton = () => (
  <div className="space-y-9">
    {/* Welcome banner */}
    <PanelSkeleton className="flex min-h-[140px] items-center justify-between">
      <div className="space-y-4">
        <Skeleton className="h-8 w-64 max-w-[60vw]" />
        <Skeleton className="h-4 w-48" />
      </div>
      <Skeleton className="h-16 w-16 rounded-full" />
    </PanelSkeleton>

    {/* Search bar */}
    <div className="flex h-[60px] items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm">
      <Skeleton className="h-5 w-5 rounded-full" />
      <Skeleton className="h-4 w-64 max-w-[70%]" />
    </div>

    {/* Four statistics */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 2xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <StatCardSkeleton key={i} />
      ))}
    </div>

    {/* Available jobs and applications */}
    <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1.6fr_1fr]">
      {/* Available jobs */}
      <PanelSkeleton className="min-h-[440px]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-4 w-16" />
        </div>

        <div className="mt-8 space-y-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-xl" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="hidden h-10 w-20 rounded-xl sm:block" />
              </div>

              <div className="mt-6 space-y-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-36" />
              </div>
            </div>
          ))}
        </div>
      </PanelSkeleton>

      <PanelSkeleton className="min-h-[440px]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-44" />
          <Skeleton className="h-4 w-6" />
        </div>

        <div className="mt-8 space-y-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <Skeleton className="h-5 w-36" />
              <Skeleton className="mt-3 h-4 w-32" />
              <Skeleton className="mt-4 h-6 w-24 rounded-full" />
            </div>
          ))}
        </div>
      </PanelSkeleton>
    </div>
  </div>
);

const DashboardSkeleton = ({ role }: DashboardSkeletonProps) => {
  const dashboardContent: Record<DashboardRole, ReactNode> = {
    admin: <AdminDashboardSkeleton />,
    recruiter: <RecruiterDashboardSkeleton />,
    student: <StudentDashboardSkeleton />,
  };

  return (
    <div
      className="flex min-h-screen bg-slate-50"
      role="status"
      aria-label={`Loading ${role} dashboard`}
      aria-busy="true"
    >
      <span className="sr-only">Loading dashboard...</span>

      <SidebarSkeleton role={role} />

      <div className="min-w-0 flex-1">
        <DashboardHeaderSkeleton />

        <main className="mx-auto max-w-[1900px] p-5 sm:p-8">
          {dashboardContent[role]}
        </main>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
