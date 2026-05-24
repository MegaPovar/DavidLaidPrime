import { useEffect, useMemo, useState } from "react";
import { AppShell } from "./components/AppShell";
import { Dashboard } from "./pages/Dashboard";
import { CalendarPage } from "./pages/Calendar";
import { WorkoutPage } from "./pages/Workout";
import { Recovery } from "./pages/Recovery";
import { WeekReview } from "./pages/WeekReview";
import { SettingsPage } from "./pages/Settings";
import { AppData, DailyRecoveryLog, Page, WorkoutSession, WorkoutTemplate } from "./types";
import { ensureWeekData, loadData, resetData, saveData } from "./storage/storage";
import { currentWeekStart } from "./utils/dates";

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData());
  const [page, setPage] = useState<Page>("dashboard");
  const [weekStart, setWeekStart] = useState(currentWeekStart());
  const [selectedSessionId, setSelectedSessionId] = useState<string | undefined>();
  const [toast, setToast] = useState("");

  useEffect(() => {
    saveData(data);
    setToast("Автосохранено");
    const timer = window.setTimeout(() => setToast(""), 1300);
    return () => window.clearTimeout(timer);
  }, [data]);

  useEffect(() => {
    setData((current) => ensureWeekData(current, weekStart));
  }, [weekStart]);

  const selectedSession = useMemo(() => data.sessions.find((session) => session.id === selectedSessionId), [data.sessions, selectedSessionId]);
  const updateSession = (session: WorkoutSession) => setData((current) => ({ ...current, sessions: current.sessions.map((item) => item.id === session.id ? session : item) }));
  const updateRecovery = (log: DailyRecoveryLog) => setData((current) => ({ ...current, recoveryLogs: [...current.recoveryLogs.filter((item) => item.date !== log.date), log].sort((a, b) => a.date.localeCompare(b.date)) }));
  const updateTemplates = (templates: WorkoutTemplate[]) => setData((current) => ({ ...current, templates }));

  return (
    <AppShell page={page} setPage={setPage}>
      {page === "dashboard" && <Dashboard data={data} weekStart={weekStart} setWeekStart={setWeekStart} setPage={setPage} selectSession={(session) => setSelectedSessionId(session.id)} />}
      {page === "calendar" && <CalendarPage data={data} weekStart={weekStart} setWeekStart={setWeekStart} updateSession={updateSession} selectSession={(session) => setSelectedSessionId(session.id)} goWorkout={() => setPage("workout")} />}
      {page === "workout" && <WorkoutPage data={data} session={selectedSession} updateSession={updateSession} />}
      {page === "recovery" && <Recovery data={data} weekStart={weekStart} updateRecovery={updateRecovery} />}
      {page === "review" && <WeekReview data={data} weekStart={weekStart} setWeekStart={setWeekStart} />}
      {page === "settings" && <SettingsPage data={data} updateSettings={(settings) => setData((current) => ({ ...current, settings }))} updateTemplates={updateTemplates} reset={() => setData(resetData())} importData={setData} />}
      {toast && <div className="fixed right-4 top-4 z-50 rounded-2xl border border-emerald/25 bg-emerald/15 px-4 py-3 text-sm font-semibold text-emerald shadow-card backdrop-blur">{toast}</div>}
    </AppShell>
  );
}
