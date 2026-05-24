import { Download, RotateCcw, Upload } from "lucide-react";
import { AppData, UserSettings, WorkoutTemplate } from "../types";
import { Button, Card, Input, Textarea } from "../components/ui";

export function SettingsPage({ data, updateSettings, updateTemplates, reset, importData }: { data: AppData; updateSettings: (settings: UserSettings) => void; updateTemplates: (templates: WorkoutTemplate[]) => void; reset: () => void; importData: (data: AppData) => void }) {
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "muscle-os-data.json";
    link.click();
    URL.revokeObjectURL(url);
  };
  const changeTemplate = (id: string, value: string) => updateTemplates(data.templates.map((template) => template.id === id ? { ...template, description: value } : template));
  return (
    <div className="space-y-6">
      <header><p className="text-sm font-semibold text-emerald">Settings</p><h2 className="mt-2 text-4xl font-black">Настройки Muscle OS</h2></header>
      <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
        <Card className="space-y-4">
          <h3 className="text-xl font-bold">Цели недели</h3>
          <label className="block text-sm text-white/55">Цель по сну<Input type="number" value={data.settings.sleepGoal} onChange={(e) => updateSettings({ ...data.settings, sleepGoal: Number(e.target.value) })} className="mt-2" /></label>
          <label className="block text-sm text-white/55">Цель по шагам<Input type="number" value={data.settings.stepsGoal} onChange={(e) => updateSettings({ ...data.settings, stepsGoal: Number(e.target.value) })} className="mt-2" /></label>
          <label className="block text-sm text-white/55">Тренировок в неделю<Input type="number" value={data.settings.workoutsPerWeek} onChange={(e) => updateSettings({ ...data.settings, workoutsPerWeek: Number(e.target.value) })} className="mt-2" /></label>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button variant="ghost" onClick={exportJson}><Download size={17} />Экспорт JSON</Button>
            <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/10"><Upload size={17} />Импорт JSON<input type="file" accept="application/json" className="hidden" onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) importData(JSON.parse(await file.text()) as AppData);
            }} /></label>
            <Button variant="danger" onClick={reset}><RotateCcw size={17} />Сброс данных</Button>
          </div>
        </Card>
        <Card>
          <h3 className="text-xl font-bold">Редактирование тренировочного плана</h3>
          <p className="mt-2 text-sm text-white/50">Базовый план лежит в `src/data/workoutPlan.ts`; здесь можно быстро менять описания, а полное редактирование упражнений удобно расширить позже.</p>
          <div className="mt-5 space-y-4">
            {data.templates.map((template) => <div key={template.id} className="rounded-2xl border border-white/10 bg-ink/35 p-4"><h4 className="font-bold">{template.name}</h4><Textarea value={template.description} onChange={(e) => changeTemplate(template.id, e.target.value)} className="mt-3" /><p className="mt-2 text-xs text-white/45">{template.exercises.length} упражнений</p></div>)}
          </div>
        </Card>
      </div>
    </div>
  );
}
