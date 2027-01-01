
"use client";

import { useEffect, useState } from "react";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/jobs`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to fetch jobs");
        }

        setJobs(result.data || []);
      } catch (err) {
        setError(err.message || "Unable to connect to the server");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    return (
      job.job_title?.toLowerCase().includes(searchText) ||
      job.company_name?.toLowerCase().includes(searchText) ||
      job.location?.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Find Jobs
          </h1>
          <p className="mt-2 text-slate-500">
            Discover opportunities that match your career goals.
          </p>
        </div>

        <div className="mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title, company or location..."
            className="w-full rounded-xl border border-slate-200 bg-white px-5 py-4 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">
            Available Jobs
          </h2>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            {filteredJobs.length} Jobs
          </span>
        </div>

        {loading && (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500 shadow-sm">
            Loading jobs...
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 p-5 text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <h3 className="text-lg font-semibold text-slate-800">
              No jobs found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or add jobs through the Jobs API.
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {job.job_title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-600">
                      {job.company_name}
                    </p>
                  </div>

                  <span className="rounded-lg bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>
                </div>

                <div className="mb-4 flex flex-wrap gap-2 text-sm text-slate-600">
                  <span className="rounded-md bg-slate-100 px-3 py-2">
                    {job.location || "Location not specified"}
                  </span>

                  <span className="rounded-md bg-slate-100 px-3 py-2">
                    {job.work_mode || "Not specified"}
                  </span>

                  {job.employment_type && (
                    <span className="rounded-md bg-slate-100 px-3 py-2">
                      {job.employment_type}
                    </span>
                  )}
                </div>

                <div className="mb-4 text-sm text-slate-600">
                  <p>
                    Experience: {job.experience_min ?? 0} -{" "}
                    {job.experience_max ?? "Not specified"} years
                  </p>

                  <p className="mt-2">
                    Salary:{" "}
                    {job.salary_min_lpa != null
                      ? `₹${job.salary_min_lpa} - ₹${job.salary_max_lpa ?? "Not specified"} LPA`
                      : "Not specified"}
                  </p>
                </div>

                {job.required_skills && (
                  <div className="mb-5 flex flex-wrap gap-2">
                    {(Array.isArray(job.required_skills)
                      ? job.required_skills
                      : JSON.parse(job.required_skills)
                    ).map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-md bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {job.source_job_url && (
                  <a
                    href={job.source_job_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    View Job
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
