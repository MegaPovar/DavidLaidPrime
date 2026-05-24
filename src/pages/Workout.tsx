import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { AppData, ExerciseLog, SetLog, WorkoutSession, WorkoutStatus } from "../types";
import { Badge, Button, Card, Input, Progress, Select, Textarea } from "../components/ui";
import { exerciseBadge, exerciseHint, exerciseVolume, findPreviousExerciseLog, workoutProgress } from "../utils/metrics";
import { prettyDate } from "../utils/dates";

const weightSteps = [-2.5, -1, 1, 2.5, 5];

export function WorkoutPage({ data, session, updateSession }: { data: AppData; session?: WorkoutSession; updateSession: (session: WorkoutSession) => void }) {
  const active = session ?? data.sessions.find((item) => item.status !== "completed") ?? data.sessions[0];
  const template = data.templates.find((item) => item.id === active?.templateId);
  if (!active || !template) return <Card>Нет выбранной тренировки.</Card>;

  const updateLog = (exerciseId: string, updater: (log: ExerciseLog) => ExerciseLog) => {
    updateSession({ ...active, exerciseLogs: active.exerciseLogs.map((log) => log.exerciseId === exerciseId ? updater(log) : log) });
  };

  const updateSet = (exerciseId: string, index: number, patch: Partial<SetLog>) => {
    updateLog(exerciseId, (log) => ({ ...log, sets: log.sets.map((set, i) => i === index ? { ...set, ...patch } : set) }));
  };

  return (
    <div className="space-y-6">
      <header className="grid gap-4 lg:grid-cols-[1fr_auto]">
        <div><p className="text-sm font-semibold text-emerald">{prettyDate(active.date)}</p><h2 className="mt-2 text-4xl font-black">{template.name}</h2><p className="mt-2 text-white/50">{template.description}</p></div>
        <Card className="min-w-72">
          <div className="flex items-center justify-between"><span className="text-sm text-white/55">Прогресс тренировки</span><Badge tone="green">{workoutProgress(active)}%</Badge></div>
          <div className="mt-4"><Progress value={workoutProgress(active)} /></div>
          <div className="mt-4 flex gap-2">
            {(["planned", "completed", "skipped", "moved"] as WorkoutStatus[]).map((status) => <button key={status} onClick={() => updateSession({ ...active, status })} className={`rounded-xl px-3 py-2 text-xs font-bold ${active.status === status ? "bg-emerald text-ink" : "bg-white/5 text-white/55"}`}>{status}</button>)}
          </div>
        </Card>
      </header>

      <div className="space-y-4">
        {template.exercises.map((exercise) => {
          const log = active.exerciseLogs.find((item) => item.exerciseId === exercise.id)!;
          const previous = findPreviousExerciseLog(data, active, exercise.id);
          const badge = exerciseBadge(log, previous);
          return (
            <Card key={exercise.id} className={log.sets.every((set) => set.completed) ? "border-emerald/25 bg-emerald/[0.07]" : undefined}>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-black">{exercise.name}</h3><Badge tone={badge === "PR" || badge === "лучше прошлой" ? "green" : badge === "тяжело пошло" ? "red" : "neutral"}>{badge}</Badge></div>
                  <p className="mt-2 text-sm text-white/52">{exercise.targetSets} x {exercise.minReps}-{exercise.maxReps}, RIR {exercise.targetRirMin}-{exercise.targetRirMax} • {exercise.primaryMuscles.join(", ")}</p>
                  <p className="mt-1 text-sm text-white/40">Прошлый объём: {Math.round(exerciseVolume(previous)).toLocaleString("ru-RU")} кг</p>
                </div>
                <Button variant="ghost" onClick={() => updateLog(exercise.id, (item) => ({ ...item, skipped: !item.skipped }))}>{log.skipped ? "Вернуть" : "Пропустить"}</Button>
              </div>

              <div className="mt-5 grid gap-3">
                {log.sets.map((set, index) => (
                  <div key={index} className="grid gap-3 rounded-2xl border border-white/10 bg-ink/35 p-3 lg:grid-cols-[1.1fr_1fr_1fr_auto] lg:items-center">
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase text-white/40">Подход {index + 1} • вес</p>
                      <div className="flex flex-wrap items-center gap-2">
                        {weightSteps.map((step) => <button key={step} className="rounded-lg bg-white/7 px-2 py-1 text-xs font-bold text-white/65 hover:bg-white/12" onClick={() => updateSet(exercise.id, index, { weight: Math.max(0, +(set.weight + step).toFixed(1)) })}>{step > 0 ? "+" : ""}{step}</button>)}
                        <Input type="number" value={set.weight} onChange={(e) => updateSet(exercise.id, index, { weight: Number(e.target.value) })} className="w-24" />
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase text-white/40">Повторы</p>
                      <div className="flex items-center gap-2"><Button variant="ghost" className="h-10 min-h-10 w-10 p-0" onClick={() => updateSet(exercise.id, index, { reps: Math.max(0, set.reps - 1) })}><Minus size={16} /></Button><span className="w-10 text-center text-2xl font-black">{set.reps}</span><Button variant="ghost" className="h-10 min-h-10 w-10 p-0" onClick={() => updateSet(exercise.id, index, { reps: set.reps + 1 })}><Plus size={16} /></Button></div>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase text-white/40">RIR</p>
                      <Select value={set.rir} onChange={(e) => updateSet(exercise.id, index, { rir: Number(e.target.value) })}>{[0, 1, 2, 3].map((rir) => <option key={rir} value={rir}>{rir === 3 ? "3+" : rir}</option>)}</Select>
                    </div>
                    <Button variant={set.completed ? "primary" : "ghost"} onClick={() => updateSet(exercise.id, index, { completed: !set.completed })}><Check size={17} />{set.completed ? "Готово" : "Отметить"}</Button>
                    <button className="absolute" aria-hidden />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="ghost" onClick={() => updateLog(exercise.id, (item) => ({ ...item, sets: [...item.sets, { weight: item.sets.at(-1)?.weight ?? 0, reps: exercise.minReps, rir: exercise.targetRirMax, completed: false }] }))}><Plus size={17} />Добавить подход</Button>
                <Button variant="ghost" onClick={() => updateLog(exercise.id, (item) => ({ ...item, sets: item.sets.slice(0, -1) }))}><Trash2 size={17} />Удалить подход</Button>
              </div>
              <p className="mt-4 rounded-2xl border border-emerald/15 bg-emerald/10 p-3 text-sm text-emerald">{exerciseHint(exercise, log)}</p>
              <Textarea value={log.comment} placeholder="Комментарий к упражнению" onChange={(e) => updateLog(exercise.id, (item) => ({ ...item, comment: e.target.value }))} className="mt-3" />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
