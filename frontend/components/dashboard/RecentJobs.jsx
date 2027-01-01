
const jobs = [
  {
    id: 1,
    company: "Tech Mahindra",
    role: "Frontend Developer",
    location: "Hyderabad",
    salary: "₹4–6 LPA",
    match: 92,
    status: "New",
  },
  {
    id: 2,
    company: "Infosys",
    role: "React Developer",
    location: "Remote",
    salary: "₹5–7 LPA",
    match: 88,
    status: "New",
  },
  {
    id: 3,
    company: "TCS",
    role: "JavaScript Developer",
    location: "Hyderabad",
    salary: "₹4–5 LPA",
    match: 81,
    status: "Reviewed",
  },
];

export default function RecentJobs() {
  return (
    <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Recent Jobs
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest jobs matching your profile
          </p>
        </div>

        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              <th className="px-3 py-4 font-medium">Company</th>
              <th className="px-3 py-4 font-medium">Job Role</th>
              <th className="px-3 py-4 font-medium">Location</th>
              <th className="px-3 py-4 font-medium">Salary</th>
              <th className="px-3 py-4 font-medium">Match</th>
              <th className="px-3 py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
              >
                <td className="px-3 py-4 font-semibold text-gray-800">
                  {job.company}
                </td>
                <td className="px-3 py-4 text-gray-600">
                  {job.role}
                </td>
                <td className="px-3 py-4 text-gray-600">
                  {job.location}
                </td>
                <td className="px-3 py-4 text-gray-600">
                  {job.salary}
                </td>
                <td className="px-3 py-4">
                  <span className="font-semibold text-green-600">
                    {job.match}%
                  </span>
                </td>
                <td className="px-3 py-4">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                    {job.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
