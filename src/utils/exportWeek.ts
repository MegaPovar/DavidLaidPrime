import { AppData } from "../types";
import { getWeekRecovery, getWeekSessions, workoutVolume } from "./metrics";

const csvCell = (value: string | number | boolean | undefined) => `"${String(value ?? "").replaceAll('"', '""')}"`;

export const exportWeekCsv = (data: AppData, weekStart: string) => {
  const rows: Array<Array<string | number | boolean | undefined>> = [
    ["Тип", "Дата", "Тренировка", "Упражнение", "Подход", "Вес", "Повторы", "RIR", "Выполнено", "Объём", "Комментарий"],
  ];

  getWeekSessions(data, weekStart).forEach((session) => {
    const workout = data.templates.find((template) => template.id === session.templateId);
    session.exerciseLogs.forEach((log) => {
      const exercise = workout?.exercises.find((item) => item.id === log.exerciseId);
      log.sets.forEach((set, index) => {
        rows.push([
          "Тренировка",
          session.date,
          workout?.name,
          exercise?.name,
          index + 1,
          set.weight,
          set.reps,
          set.rir,
          set.completed ? "да" : "нет",
          set.completed ? set.weight * set.reps : 0,
          log.comment,
        ]);
      });
    });
    rows.push(["Итого", session.date, workout?.name, "", "", "", "", "", session.status, Math.round(workoutVolume(session)), session.notes]);
  });

  getWeekRecovery(data, weekStart).forEach((log) => {
    rows.push(["Восстановление", log.date, "", "Сон", "", log.sleepHours, "часы", "", log.sleepHours > 0 ? "да" : "нет", "", log.comment]);
    rows.push(["Восстановление", log.date, "", "Шаги", "", log.steps, "шаги", "", log.steps > 0 ? "да" : "нет", "", ""]);
    rows.push(["Восстановление", log.date, "", "Энергия", "", log.energy, "/10", "", log.energy > 0 ? "да" : "нет", "", ""]);
    rows.push(["Восстановление", log.date, "", "Вес тела", "", log.bodyWeight, "кг", "", log.bodyWeight > 0 ? "да" : "нет", "", ""]);
  });

  const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(";")).join("\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `muscle-os-week-${weekStart}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
