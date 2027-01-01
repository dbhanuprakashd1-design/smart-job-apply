
export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
      {/* Page title */}
      <div>
        <h1 className="text-xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's your job search overview.
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="hidden items-center rounded-lg border border-gray-200 px-3 py-2 md:flex">
          <span className="mr-2 text-gray-400">⌕</span>
          <input
            type="text"
            placeholder="Search jobs..."
            className="w-48 text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Notification indicator */}
        <div
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-lg"
          aria-label="Notifications"
          title="Notifications"
        >
          ♧
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </div>

        {/* User profile */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
            BP
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              User
            </p>
            <p className="text-xs text-gray-500">
              Frontend Developer
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
