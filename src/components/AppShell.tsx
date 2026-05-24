import { Activity, BarChart3, CalendarDays, Dumbbell, HeartPulse, Home, Settings } from "lucide-react";
import { Page } from "../types";
import { cn } from "../utils/cn";

const nav = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "workout", label: "Workout", icon: Dumbbell },
  { id: "recovery", label: "Recovery", icon: HeartPulse },
  { id: "review", label: "Week Review", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export function AppShell({ page, setPage, children }: { page: Page; setPage: (page: Page) => void; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.12),transparent_32%),linear-gradient(135deg,#05070b,#071426_45%,#05070b)] text-white">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-72 border-r border-white/10 bg-ink/55 p-5 backdrop-blur-xl lg:block">
        <div className="mb-9 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald text-ink shadow-glow"><Activity size={22} /></div>
          <div>
            <h1 className="text-xl font-black">Muscle OS</h1>
            <p className="text-xs text-white/45">Growth command center</p>
          </div>
        </div>
        <nav className="space-y-2">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => setPage(item.id)} className={cn("flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-white/62 transition hover:bg-white/8 hover:text-white", page === item.id && "bg-white/10 text-white shadow-card")}>
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
      <main className="pb-24 lg:ml-72 lg:pb-8">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">{children}</div>
      </main>
      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-6 border-t border-white/10 bg-ink/90 p-2 backdrop-blur-xl lg:hidden">
        {nav.map((item) => {
          const Icon = item.icon;
          return <button key={item.id} onClick={() => setPage(item.id)} className={cn("flex flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-semibold text-white/55", page === item.id && "bg-white/10 text-emerald")}><Icon size={18} />{item.label.split(" ")[0]}</button>;
        })}
      </nav>
    </div>
  );
}
