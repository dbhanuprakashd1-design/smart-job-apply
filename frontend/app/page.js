
"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import RecentJobs from "../components/dashboard/RecentJobs";

export default function Home() {
  const [stats, setStats] = useState({
    totalJobs: 0,
    matchingJobs: 0,
    appliedJobs: 0,
    pendingApplications: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/stats`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load dashboard");
        }

        setStats(result.data);
      } catch (err) {
        setError(err.message || "Unable to connect to backend");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const statistics = [
    {
      title: "Total Jobs Found",
      value: stats.totalJobs,
      color: "text-gray-800",
    },
    {
      title: "Matching Jobs",
      value: stats.matchingJobs,
      color: "text-purple-600",
    },
    {
      title: "Applied Jobs",
      value: stats.appliedJobs,
      color: "text-blue-600",
    },
    {
      title: "Pending Applications",
      value: stats.pendingApplications,
      color: "text-orange-500",
    },
  ];

  return (
    <DashboardLayout>
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Welcome to SmartApply!
        </h2>

        <p className="mt-2 text-gray-500">
          Manage your job search and applications in one place.
        </p>

        {error && (
          <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-6"
            >
              <p className="text-sm text-gray-500">{item.title}</p>

              <h3 className={`mt-3 text-3xl font-bold ${item.color}`}>
                {loading ? "..." : item.value}
              </h3>
            </div>
          ))}
        </div>

        <RecentJobs />
      </div>
    </DashboardLayout>
  );
}
