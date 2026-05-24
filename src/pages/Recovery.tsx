import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AppData, DailyRecoveryLog } from "../types";
import { Button, Card, Input, Textarea } from "../components/ui";
import { getWeekDays, prettyDate } from "../utils/dates";

export function Recovery({ data, weekStart, updateRecovery }: { data: AppData; weekStart: string; updateRecovery: (log: DailyRecoveryLog) => void }) {
  const days = getWeekDays(weekStart);
  const today = new Date().toISOString().slice(0, 10);
  const [activeDate, setActiveDate] = useState(days.some((day) => day.date === today) ? today : days[0].date);
  const log = data.recoveryLogs.find((item) => item.date === activeDate) ?? { date: activeDate, sleepHours: 0, sleepQuality: 0, steps: 0, energy: 0, mood: 0, bodyWeight: 0, comment: "" };
  const save = (patch: Partial<DailyRecoveryLog>) => updateRecovery({ ...log, ...patch });
  return (
    <div className="space-y-6">
      <header><p className="text-sm font-semibold text-emerald">Recovery / Восстановление</p><h2 className="mt-2 text-4xl font-black">{prettyDate(log.date)}</h2></header>
      <div className="grid gap-4 lg:grid-cols-[.85fr_1.15fr]">
        <Card>
          <h3 className="text-xl font-bold">Неделя</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
            {days.map((day) => {
              const item = data.recoveryLogs.find((entry) => entry.date === day.date);
              return <button key={day.date} onClick={() => setActiveDate(day.date)} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"><p className="text-sm font-bold">{day.label}</p><p className="text-xs text-white/45">{item?.sleepHours ?? 0} ч • {item?.steps ?? 0} шагов</p></button>;
            })}
          </div>
        </Card>
        <Card className="space-y-6">
          <div>
            <p className="mb-2 text-sm text-white/55">Сон</p>
            <div className="flex items-center gap-3"><Button variant="ghost" onClick={() => save({ sleepHours: Math.max(0, log.sleepHours - 0.5) })}><Minus size={16} /></Button><span className="min-w-24 text-center text-4xl font-black">{log.sleepHours.toFixed(1)} ч</span><Button variant="ghost" onClick={() => save({ sleepHours: log.sleepHours + 0.5 })}><Plus size={16} /></Button></div>
          </div>
          <div>
            <p className="mb-2 text-sm text-white/55">Шаги</p>
            <Input type="number" value={log.steps} onChange={(e) => save({ steps: Number(e.target.value) })} />
            <div className="mt-2 flex flex-wrap gap-2">{[5000, 8000, 10000, 12000].map((steps) => <Button key={steps} variant="ghost" onClick={() => save({ steps })}>{steps.toLocaleString("ru-RU")}</Button>)}</div>
          </div>
          <Slider label="Качество сна" value={log.sleepQuality} onChange={(sleepQuality) => save({ sleepQuality })} />
          <Slider label="Энергия перед тренировкой" value={log.energy} onChange={(energy) => save({ energy })} />
          <Slider label="Настроение" value={log.mood} onChange={(mood) => save({ mood })} />
          <div><p className="mb-2 text-sm text-white/55">Вес тела</p><Input type="number" step="0.1" value={log.bodyWeight} onChange={(e) => save({ bodyWeight: Number(e.target.value) })} /></div>
          <Textarea value={log.comment} placeholder="Комментарий дня" onChange={(e) => save({ comment: e.target.value })} />
        </Card>
      </div>
    </div>
  );
}

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return <div><div className="mb-2 flex justify-between text-sm"><span className="text-white/55">{label}</span><span className="font-bold text-emerald">{value}/10</span></div><input type="range" min={1} max={10} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-emerald" /></div>;
}
