import {
  LayoutDashboard,
  BookOpen,
  Layers,
  ClipboardList,
  GraduationCap,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Clock,
  Flame,
  Target,
  Plus,
} from "lucide-react";

const navigation = [
  {
    title: "LEARNING",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, active: true },
      { name: "Academic Years", icon: GraduationCap },
      { name: "Subjects", icon: BookOpen },
      { name: "Lessons", icon: ClipboardList },
    ],
  },
  {
    title: "PRACTICE",
    items: [
      { name: "Flashcards", icon: Layers },
      { name: "Examinations", icon: ClipboardList },
      { name: "AI Tutor", icon: GraduationCap },
      { name: "Question Bank", icon: BookOpen },
    ],
  },
  {
    title: "PLANNING",
    items: [
      { name: "Study Planner", icon: CalendarDays },
      { name: "Calendar", icon: CalendarDays },
      { name: "Progress & Analytics", icon: ChartNoAxesCombined },
    ],
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-200 bg-white p-5 md:block">

        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <BookOpen size={24} />
          </div>
          <span className="text-2xl font-bold text-blue-600">
            Memora
          </span>
        </div>

        {navigation.map((group) => (
          <div key={group.title} className="mb-8">

            <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400">
              {group.title}
            </p>

            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      item.active
                        ? "bg-blue-50 font-semibold text-blue-600"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={19} />
                    {item.name}
                  </button>
                );
              })}
            </nav>

          </div>
        ))}

        <button className="absolute bottom-6 left-5 flex items-center gap-3 text-sm text-slate-500">
          <Settings size={19} />
          Settings
        </button>

      </aside>

      {/* Main content */}
      <main className="md:ml-64">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">

          <div>
            <h1 className="text-xl font-bold">Dashboard</h1>
            <p className="text-sm text-slate-500">
              Your personal learning space
            </p>
          </div>

          <div className="flex items-center gap-5">
            <button className="text-slate-500">
              <Search size={21} />
            </button>

            <button className="text-slate-500">
              <Bell size={21} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
              M
            </div>
          </div>

        </header>

        {/* Dashboard content */}
        <div className="p-8">

          {/* Greeting */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold">
              Assalaamu aleykoum! 👋
            </h2>

            <p className="mt-2 text-slate-500">
              Ready to be better than yesterday?
            </p>
          </section>

          {/* Statistics */}
          <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              title="Study time"
              value="0h 00m"
              description="Total learning time"
              icon={Clock}
            />

            <StatCard
              title="Study streak"
              value="0 days"
              description="Keep building consistency"
              icon={Flame}
            />

            <StatCard
              title="Lessons completed"
              value="0"
              description="Your learning journey"
              icon={BookOpen}
            />

            <StatCard
              title="Mastery"
              value="0%"
              description="Overall knowledge"
              icon={Target}
            />

          </section>

          {/* Study goal */}
          <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Daily study goal</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Your goal is 60 minutes today.
                </p>
              </div>

              <span className="font-semibold text-blue-600">
                0 / 60 min
              </span>
            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-0 rounded-full bg-blue-600" />
            </div>

          </section>

          {/* Recent lessons */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            <div className="rounded-xl border border-slate-200 bg-white p-6">

              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-semibold">Recent lessons</h3>

                <button className="flex items-center gap-1 text-sm font-medium text-blue-600">
                  <Plus size={17} />
                  Add lesson
                </button>
              </div>

              <div className="py-10 text-center">
                <BookOpen
                  size={35}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 font-medium text-slate-600">
                  No lessons yet
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Upload your first lesson to get started.
                </p>
              </div>

            </div>

            {/* Upcoming activities */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">

              <h3 className="mb-5 font-semibold">
                Upcoming activities
              </h3>

              <div className="py-10 text-center">
                <CalendarDays
                  size={35}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 font-medium text-slate-600">
                  Nothing scheduled
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Your upcoming activities will appear here.
                </p>
              </div>

            </div>

          </section>

        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>

        <Icon size={21} className="text-blue-600" />
      </div>

      <h3 className="mt-4 text-2xl font-bold">{value}</h3>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>

    </div>
  );
}

export default App;