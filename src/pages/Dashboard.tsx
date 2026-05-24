import { CalendarDays, Dumbbell, Footprints, Moon, Play, TrendingUp } from "lucide-react";
import { AppData, Page, WorkoutSession } from "../types";
import { Card, Button, Progress, Stat, Badge } from "../components/ui";
import { computeWeeklyReview, getWeekRecovery, getWeekSessions, workoutProgress } from "../utils/metrics";
import { prettyDate, weekLabel } from "../utils/dates";
import { MiniAreaChart } from "../components/Charts";
import { WeekNavigator } from "../components/WeekNavigator";

export function Dashboard({ data, weekStart, setWeekStart, setPage, selectSession }: { data: AppData; weekStart: string; setWeekStart: (weekStart: string) => void; setPage: (page: Page) => void; selectSession: (session: WorkoutSession) => void }) {
  const review = computeWeeklyReview(data, weekStart);
  const sessions = getWeekSessions(data, weekStart);
  const recovery = getWeekRecovery(data, weekStart);
  const hasRecoveryData = recovery.some((log) => log.sleepHours > 0 || log.steps > 0 || log.energy > 0);
  const next = sessions.find((session) => session.status === "planned") ?? sessions[0];
  const chart = recovery.map((log) => ({ name: log.date.slice(5), Сон: log.sleepHours, Шаги: Math.round(log.steps / 1000) }));

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald">Текущая неделя: {weekLabel(weekStart)}</p>
          <h2 className="mt-2 text-4xl font-black tracking-normal text-white">Центр прогресса</h2>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <WeekNavigator weekStart={weekStart} setWeekStart={setWeekStart} />
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => next && (selectSession(next), setPage("workout"))}><Play size={18} />Начать тренировку</Button>
            <Button variant="ghost" onClick={() => setPage("recovery")}><Moon size={18} />Записать сон</Button>
            <Button variant="ghost" onClick={() => setPage("review")}><TrendingUp size={18} />Посмотреть неделю</Button>
          </div>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="relative overflow-hidden xl:col-span-1">
          <div className="absolute right-[-35px] top-[-35px] h-32 w-32 rounded-full bg-emerald/15 blur-2xl" />
          <p className="text-sm text-white/55">Weekly score</p>
          <div className="mt-4 flex items-end gap-2"><span className="text-6xl font-black">{review.weeklyScore}</span><span className="pb-2 text-white/45">/100</span></div>
          <Progress value={review.weeklyScore} />
          <p className="mt-3 text-sm text-white/58">{review.completedWorkouts === 0 && !hasRecoveryData ? "Начни заполнять тренировки и восстановление — score появится честно." : review.weeklyScore >= 70 ? "Система работает. Держи ритм." : "Главный рычаг недели - восстановление и стабильность."}</p>
        </Card>
        <Stat label="Тренировки" value={`${review.completedWorkouts}/${review.plannedWorkouts}`} sub={`${Math.round((review.completedWorkouts / review.plannedWorkouts) * 100)}% выполнения`} />
        <Stat label="Средний сон" value={`${review.averageSleep.toFixed(1)} ч`} sub={`цель ${data.settings.sleepGoal} ч`} />
        <Stat label="Средние шаги" value={Math.round(review.averageSteps).toLocaleString("ru-RU")} sub={`цель ${data.settings.stepsGoal.toLocaleString("ru-RU")}`} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between"><h3 className="text-xl font-bold">Ритм недели</h3><Badge tone="blue"><Footprints size={14} /> сон / шаги</Badge></div>
          <MiniAreaChart data={chart} dataKey="Сон" />
        </Card>
        <Card>
          <div className="flex items-center justify-between"><h3 className="text-xl font-bold">Ближайшая тренировка</h3><Dumbbell className="text-emerald" /></div>
          {next ? (
            <div className="mt-5 space-y-4">
              <div><p className="text-3xl font-black">{data.templates.find((item) => item.id === next.templateId)?.name}</p><p className="mt-1 text-white/50">{prettyDate(next.date)}</p></div>
              <Progress value={workoutProgress(next)} />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => (selectSession(next), setPage("workout"))}>Открыть тренировку</Button>
                <Button variant="ghost" onClick={() => setPage("calendar")}><CalendarDays size={18} />Календарь</Button>
              </div>
            </div>
          ) : <p className="mt-5 text-white/55">На этой неделе тренировок пока нет.</p>}
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {sessions.map((session) => {
          const template = data.templates.find((item) => item.id === session.templateId)!;
          return (
            <Card key={session.id} className="transition hover:-translate-y-1 hover:bg-white/[0.075]">
              <div className="flex items-start justify-between gap-3"><div><p className="text-sm text-white/45">{prettyDate(session.date)}</p><h3 className="mt-1 text-xl font-bold">{template.name}</h3></div><Badge tone={session.status === "completed" ? "green" : session.status === "skipped" ? "red" : "neutral"}>{session.status}</Badge></div>
              <p className="mt-3 text-sm text-white/55">{template.exercises.slice(0, 3).map((ex) => ex.name).join(" • ")}</p>
              <div className="mt-4"><Progress value={workoutProgress(session)} /></div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
