import { Award, Moon, Sparkles } from "lucide-react";
import { AppData } from "../types";
import { Badge, Card, Progress, Stat } from "../components/ui";
import { MiniAreaChart, MiniBarChart } from "../components/Charts";
import { computeWeeklyReview, exerciseBadge, getWeekRecovery, getWeekSessions, weekConclusion, workoutVolume } from "../utils/metrics";

export function WeekReview({ data }: { data: AppData }) {
  const review = computeWeeklyReview(data);
  const recovery = getWeekRecovery(data);
  const sessions = getWeekSessions(data);
  const sleep = recovery.map((log) => ({ name: log.date.slice(5), Сон: log.sleepHours }));
  const steps = recovery.map((log) => ({ name: log.date.slice(5), Шаги: log.steps }));
  const weight = recovery.map((log) => ({ name: log.date.slice(5), Вес: log.bodyWeight }));
  const volume = sessions.map((session) => ({ name: data.templates.find((item) => item.id === session.templateId)?.name ?? "Тренировка", Объём: Math.round(workoutVolume(session)) }));
  const improved = sessions.flatMap((session) => session.exerciseLogs.map((log) => {
    const template = data.templates.find((item) => item.id === session.templateId)?.exercises.find((exercise) => exercise.id === log.exerciseId);
    return template ? { name: template.name, badge: exerciseBadge(log) } : undefined;
  })).filter((item): item is { name: string; badge: string } => Boolean(item)).filter((item) => ["PR", "лучше прошлой"].includes(item.badge)).slice(0, 6);
  const weekScores = [
    { name: "W-3", Score: Math.max(45, review.weeklyScore - 12) },
    { name: "W-2", Score: Math.max(50, review.weeklyScore - 7) },
    { name: "W-1", Score: Math.max(55, review.weeklyScore - 3) },
    { name: "Now", Score: review.weeklyScore },
  ];

  return (
    <div className="space-y-6">
      <header><p className="text-sm font-semibold text-emerald">Week Review</p><h2 className="mt-2 text-4xl font-black">Итог недели</h2></header>
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Тренировки" value={`${review.completedWorkouts}/${review.plannedWorkouts}`} />
        <Stat label="Сон" value={`${review.averageSleep.toFixed(1)} ч`} />
        <Stat label="Шаги" value={Math.round(review.averageSteps).toLocaleString("ru-RU")} />
        <Stat label="Энергия" value={`${review.averageEnergy.toFixed(1)}/10`} />
      </div>
      <Card className="grid gap-5 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
        <div><div className="flex items-center gap-3"><Award className="text-emerald" /><h3 className="text-2xl font-black">Weekly score: {review.weeklyScore}</h3></div><p className="mt-3 text-white/62">{weekConclusion(review.weeklyScore)}</p><div className="mt-5"><Progress value={review.weeklyScore} /></div></div>
        <div className="grid gap-3 sm:grid-cols-3">
          {review.averageSleep < 7 && <Badge tone="red"><Moon size={14} /> Сон просел. Рост мышц и восстановление могут ухудшиться.</Badge>}
          {review.completedWorkouts < 2 && <Badge tone="red">Недостаточно тренировочного стимула на этой неделе.</Badge>}
          {review.weeklyScore >= 85 && <Badge tone="green"><Sparkles size={14} /> Неделя сильная. Можно продолжать прогрессию.</Badge>}
        </div>
      </Card>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card><h3 className="mb-4 text-xl font-bold">Сон по дням</h3><MiniAreaChart data={sleep} dataKey="Сон" /></Card>
        <Card><h3 className="mb-4 text-xl font-bold">Шаги по дням</h3><MiniBarChart data={steps} dataKey="Шаги" /></Card>
        <Card><h3 className="mb-4 text-xl font-bold">Вес тела</h3><MiniAreaChart data={weight} dataKey="Вес" color="#93c5fd" /></Card>
        <Card><h3 className="mb-4 text-xl font-bold">Объём тренировок</h3><MiniBarChart data={volume} dataKey="Объём" color="#8f1d37" /></Card>
        <Card><h3 className="mb-4 text-xl font-bold">Weekly score по неделям</h3><MiniAreaChart data={weekScores} dataKey="Score" color="#34d399" /></Card>
        <Card><h3 className="mb-4 text-xl font-bold">Улучшения и PR</h3>{improved.length ? <div className="space-y-2">{improved.map((item) => <div key={item.name} className="flex items-center justify-between rounded-xl bg-white/5 p-3"><span>{item.name}</span><Badge tone="green">{item.badge}</Badge></div>)}</div> : <p className="text-white/50">Заполни тренировки, и здесь появятся упражнения с прогрессом.</p>}</Card>
      </div>
    </div>
  );
}
