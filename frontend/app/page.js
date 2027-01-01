
import DashboardLayout from "../components/layout/DashboardLayout";
import RecentJobs from "../components/dashboard/RecentJobs";

export default function Home() {
  return (
    <DashboardLayout>
      <div>
        {/* Dashboard Welcome */}
        <h2 className="text-2xl font-bold text-gray-800">
          Welcome to SmartApply!
        </h2>

        <p className="mt-2 text-gray-500">
          Manage your job search and applications in one place.
        </p>

        {/* Statistics Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm text-gray-500">Total Jobs Found</p>
            <h3 className="mt-3 text-3xl font-bold text-gray-800">0</h3>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm text-gray-500">Applied Jobs</p>
            <h3 className="mt-3 text-3xl font-bold text-blue-600">0</h3>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm text-gray-500">Shortlisted</p>
            <h3 className="mt-3 text-3xl font-bold text-green-600">0</h3>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm text-gray-500">Pending Applications</p>
            <h3 className="mt-3 text-3xl font-bold text-orange-500">0</h3>
          </div>

        </div>

        {/* Recent Jobs - ADDITIONAL COMPONENT */}
        <RecentJobs />

      </div>
    </DashboardLayout>
  );
}
