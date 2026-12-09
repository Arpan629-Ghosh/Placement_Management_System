import { useEffect, useState } from "react";
import { useAppDispatch as useDispatch, useAppSelector as useSelector } from "@/app/hooks";

import Layout from "@/components/common/Layout";
import Loader from "@/components/ui/Loader";
import SearchBar from "@/components/common/inputs/SearchBar";

import JobsCard from "../components/JobsCard";
import ApplyJobModal from "../components/ApplyJobModal";
import Pagination from "@/components/ui/Pagination";

import { studentSidebarMenu } from "../constants/SidebarMenu";

import { getJobs, applyForJob } from "../studentThunks";
import { toast } from "react-toastify";
import { BriefcaseBusiness, RotateCw, Sparkles } from "lucide-react";

const JobsPage = () => {
  const dispatch = useDispatch();

  const {
    jobs,
    loading,
    jobsFetched,
    jobsLoading,
    error,
    profile,
    jobPagination,
  } = useSelector((state) => state.student);

  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("latest");
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetchJobs(1);
  }, [debouncedSearch, jobType, location, sort]);

  const fetchJobs = (page = 1) => {
    dispatch(
      getJobs({
        page,
        limit: 10,
        search: debouncedSearch,
        jobType,
        location,
        sort,
      }),
    );
  };

  const hasActiveFilters = Boolean(
    search.trim() || jobType || location.trim(),
  );

  return (
    <Layout
      sidebarMenu={studentSidebarMenu}
      navbarTitle="Available Jobs"
      navbarSubtitle="Explore and apply for jobs"
      userName={profile?.user?.name}
      department={profile?.department}
      profilePicture={profile?.profilePicture?.url}
    >
      <div className="space-y-6">
        {/* Header */}

        {/* Filters */}

        <div className="grid md:grid-cols-5 gap-4">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, skills..."
          />

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="
      border
      rounded-xl
      px-4
      py-2
      bg-white
    "
          >
            <option value="">All Types</option>
            <option value="full_time">Full Time</option>
            <option value="internship">Internship</option>
            <option value="part_time">Part Time</option>
          </select>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="
      border
      rounded-xl
      px-4
      py-2
    "
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="
      border
      rounded-xl
      px-4
      py-2
      bg-white
    "
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="deadline">Nearest Deadline</option>
            <option value="salary_high">Highest Salary</option>
            <option value="salary_low">Lowest Salary</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setJobType("");
              setLocation("");
              setSort("latest");
            }}
            className="
      rounded-xl
      border
      bg-white
      hover:bg-slate-50
      px-4
      py-2
      font-medium
    "
          >
            Reset Filters
          </button>
        </div>

        {/* Jobs */}

        {jobsLoading || (!jobsFetched && !error) ? (
          <Loader text="Loading Jobs..." />
        ) : !jobsFetched && error ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-8 text-center"
          >
            <h2 className="text-lg font-semibold text-rose-900">
              We couldn't load the jobs
            </h2>
            <p className="mt-2 text-sm text-rose-700">
              Please try again in a moment.
            </p>
            <button
              type="button"
              onClick={() => fetchJobs(1)}
              className="mt-4 rounded-xl bg-rose-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
            >
              Try again
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-indigo-50 to-violet-100 px-6 py-12 text-center shadow-sm sm:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-md shadow-indigo-200/60">
              {hasActiveFilters ? (
                <BriefcaseBusiness size={30} />
              ) : (
                <Sparkles size={30} />
              )}
            </div>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              {hasActiveFilters ? "Try another search" : "Upcoming openings"}
            </p>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {hasActiveFilters
                ? "No jobs match your filters"
                : "No openings just yet"}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
              {hasActiveFilters
                ? "Try changing your keywords, job type, or location to find more opportunities."
                : "There are no jobs open for applications right now. New opportunities will appear here as soon as they're posted—please check back soon."}
            </p>

            <button
              type="button"
              onClick={() => {
                if (hasActiveFilters) {
                  setSearch("");
                  setJobType("");
                  setLocation("");
                  setSort("latest");
                } else {
                  fetchJobs(1);
                }
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              {hasActiveFilters ? (
                "Clear filters"
              ) : (
                <>
                  <RotateCw size={16} />
                  Check for openings
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobsCard
                key={job._id}
                job={job}
                onApply={(job) => {
                  setSelectedJob(job);
                  setApplyModalOpen(true);
                }}
              />
            ))}
          </div>
        )}

        {/* Pagination */}

        <Pagination
          currentPage={jobPagination.currentPage}
          totalPages={jobPagination.totalPages}
          onPageChange={fetchJobs}
        />

        {/* Apply Modal */}

        <ApplyJobModal
          open={applyModalOpen}
          job={selectedJob}
          hasResume={!!profile?.resume}
          loading={loading}
          onClose={() => {
            setApplyModalOpen(false);
            setSelectedJob(null);
          }}
          onConfirm={async () => {
            const res = await dispatch(applyForJob(selectedJob._id));

            if (res.meta.requestStatus === "fulfilled") {
              toast.success(res.payload.message || "Applied successfully");
              setApplyModalOpen(false);
            } else {
              toast.error(res.payload?.message || "Failed to apply for job");
            }
          }}
        />
      </div>
    </Layout>
  );
};

export default JobsPage;
