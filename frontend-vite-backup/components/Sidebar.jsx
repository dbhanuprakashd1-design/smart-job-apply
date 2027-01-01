import {
  LayoutDashboard,
  Search,
  Target,
  BriefcaseBusiness,
  FileText,
  UserRound,
  Settings,
  Bell,
  Bot,
  X,
} from 'lucide-react'

const menuItems = [
  {
    title: 'MAIN MENU',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard },
      { name: 'Job Search', icon: Search },
      { name: 'Matched Jobs', icon: Target },
      { name: 'Applications', icon: BriefcaseBusiness },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { name: 'Resume Management', icon: FileText },
      { name: 'My Profile', icon: UserRound },
      { name: 'Notifications', icon: Bell },
    ],
  },
  {
    title: 'SYSTEM',
    items: [
      { name: 'Automation Settings', icon: Bot },
      { name: 'Settings', icon: Settings },
    ],
  },
]

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <BriefcaseBusiness size={21} />
            </div>

            <div>
              <h1 className="text-sm font-bold text-slate-900">
                Smart Job Apply
              </h1>
              <p className="text-xs text-slate-500">Career Assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
          {menuItems.map((section) => (
            <div key={section.title}>
              <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-slate-400">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon
                  const active = item.name === 'Dashboard'

                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        onClose()
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <Icon size={19} />
                      {item.name}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-200 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-sm font-semibold text-slate-800">
              Job Search Assistant
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Find your next opportunity.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar