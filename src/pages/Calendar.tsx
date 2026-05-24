import { CalendarPlus } from "lucide-react";
import { AppData, WorkoutSession, WorkoutStatus } from "../types";
import { Badge, Button, Card, Select } from "../components/ui";
import { getWeekDays, prettyDate } from "../utils/dates";
import { WeekNavigator } from "../components/WeekNavigator";

export function CalendarPage({ data, weekStart, setWeekStart, updateSession, selectSession, goWorkout }: { data: AppData; weekStart: string; setWeekStart: (weekStart: string) => void; updateSession: (session: WorkoutSession) => void; selectSession: (session: WorkoutSession) => void; goWorkout: () => void }) {
  const days = getWeekDays(weekStart);
  const statuses: WorkoutStatus[] = ["planned", "completed", "skipped", "moved"];
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-semibold text-emerald">Гибкий недельный цикл</p><h2 className="mt-2 text-4xl font-black">Календарь тренировок</h2></div>
        <WeekNavigator weekStart={weekStart} setWeekStart={setWeekStart} />
      </header>
      <div className="grid gap-4 lg:grid-cols-7">
        {days.map((day) => {
          const sessions = data.sessions.filter((session) => session.date === day.date);
          return (
            <Card key={day.date} className="min-h-56 p-4">
              <div className="mb-4"><p className="text-sm uppercase text-white/40">{day.day}</p><p className="text-xl font-bold">{day.label}</p></div>
              <div className="space-y-3">
                {sessions.map((session) => {
                  const template = data.templates.find((item) => item.id === session.templateId)!;
                  return (
                    <div key={session.id} className="rounded-2xl border border-white/10 bg-ink/35 p-3">
                      <div className="flex items-start justify-between gap-2"><h3 className="font-bold">{template.name}</h3><Badge tone={session.status === "completed" ? "green" : session.status === "skipped" ? "red" : "neutral"}>{session.status}</Badge></div>
                      <p className="mt-2 text-xs text-white/50">{template.exercises.slice(0, 2).map((ex) => ex.name).join(", ")}</p>
                      <div className="mt-3 grid gap-2">
                        <Select value={session.status} onChange={(e) => updateSession({ ...session, status: e.target.value as WorkoutStatus })}>{statuses.map((status) => <option key={status}>{status}</option>)}</Select>
                        <input type="date" value={session.date} onChange={(e) => updateSession({ ...session, date: e.target.value, status: "moved" })} className="h-10 rounded-xl border border-white/10 bg-ink/70 px-2 text-sm text-white" />
                        <Button variant="ghost" className="w-full" onClick={() => (selectSession(session), goWorkout())}>Открыть тренировку</Button>
                      </div>
                    </div>
                  );
                })}
                {!sessions.length && <div className="grid h-28 place-items-center rounded-2xl border border-dashed border-white/10 text-center text-sm text-white/35"><CalendarPlus size={20} />Свободный день</div>}
              </div>
            </Card>
          );
        })}
      </div>
      <p className="text-sm text-white/45">Даты можно двигать как угодно: цикл Верх #1 → Низ + плечи #2 → Верх + ноги #3 сохраняется в самих тренировках.</p>
    </div>
  );
}
