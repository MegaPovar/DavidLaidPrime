import { AppData, ExerciseLog, ExerciseTemplate, WorkoutSession } from "../types";
import { currentWeekStart, getWeekDays, isDateInWeek } from "./dates";

export const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));

export const average = (values: number[]) => {
  const valid = values.filter((value) => Number.isFinite(value) && value > 0);
  return valid.length ? valid.reduce((sum, value) => sum + value, 0) / valid.length : 0;
};

export const getWeekSessions = (data: AppData, weekStart = currentWeekStart()) =>
  data.sessions.filter((session) => isDateInWeek(session.date, weekStart));

export const getWeekRecovery = (data: AppData, weekStart = currentWeekStart()) => {
  const days = getWeekDays(weekStart).map((day) => day.date);
  return days.map((date) => data.recoveryLogs.find((log) => log.date === date) ?? {
    date,
    sleepHours: 0,
    sleepQuality: 0,
    steps: 0,
    energy: 0,
    mood: 0,
    bodyWeight: 0,
    comment: "",
  });
};

export const computeWeeklyReview = (data: AppData, weekStart = currentWeekStart()) => {
  const sessions = getWeekSessions(data, weekStart);
  const recovery = getWeekRecovery(data, weekStart);
  const plannedWorkouts = sessions.length || data.settings.workoutsPerWeek;
  const completedWorkouts = sessions.filter((session) => session.status === "completed").length;
  const averageSleep = average(recovery.map((log) => log.sleepHours));
  const averageSteps = average(recovery.map((log) => log.steps));
  const averageEnergy = average(recovery.map((log) => log.energy));
  const trainingScore = clamp((completedWorkouts / Math.max(plannedWorkouts, 1)) * 100);
  const sleepScore = clamp((averageSleep / data.settings.sleepGoal) * 100);
  const stepsScore = clamp((averageSteps / data.settings.stepsGoal) * 100);
  const energyScore = clamp((averageEnergy / 10) * 100);
  const weeklyScore = Math.round(trainingScore * 0.5 + sleepScore * 0.25 + stepsScore * 0.15 + energyScore * 0.1);
  return { weekStart, plannedWorkouts, completedWorkouts, averageSleep, averageSteps, averageEnergy, weeklyScore };
};

export const workoutVolume = (session: WorkoutSession) =>
  session.exerciseLogs.reduce((total, exercise) =>
    total + exercise.sets.reduce((sum, set) => sum + (set.completed ? set.weight * set.reps : 0), 0), 0);

export const workoutProgress = (session: WorkoutSession) => {
  const sets = session.exerciseLogs.flatMap((exercise) => exercise.sets);
  if (!sets.length) return 0;
  return Math.round((sets.filter((set) => set.completed).length / sets.length) * 100);
};

export const findPreviousExerciseLog = (data: AppData, session: WorkoutSession, exerciseId: string) =>
  data.sessions
    .filter((item) => item.date < session.date && item.status === "completed")
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((item) => item.exerciseLogs.find((log) => log.exerciseId === exerciseId))
    .find(Boolean);

export const exerciseVolume = (log?: ExerciseLog) =>
  log?.sets.reduce((sum, set) => sum + (set.completed ? set.weight * set.reps : 0), 0) ?? 0;

export const exerciseBadge = (current: ExerciseLog, previous?: ExerciseLog) => {
  const currentVolume = exerciseVolume(current);
  const previousVolume = exerciseVolume(previous);
  if (current.skipped) return "пропущено";
  if (!currentVolume) return "в работе";
  if (!previousVolume) return "PR";
  if (currentVolume > previousVolume * 1.05) return "лучше прошлой";
  if (currentVolume >= previousVolume * 0.95) return "стабильно";
  return "тяжело пошло";
};

export const exerciseHint = (template: ExerciseTemplate, log: ExerciseLog) => {
  if (log.skipped) return "Упражнение пропущено. Не страшно, но не делай это привычкой.";
  const completed = log.sets.filter((set) => set.completed);
  if (!completed.length) return "Заполни подходы, и Muscle OS подскажет следующий шаг.";
  const allTop = completed.length >= template.targetSets && completed.every((set) => set.reps >= template.maxReps && set.rir >= template.targetRirMin);
  const allRirZero = completed.length >= template.targetSets && completed.every((set) => set.rir === 0);
  const repsDrop = completed.length > 1 && completed[completed.length - 1].reps <= completed[0].reps - 3;
  if (allTop) return "Можно добавить вес в следующий раз.";
  if (allRirZero || repsDrop) return "Вес мог быть слишком тяжёлым. В следующий раз можно оставить или немного снизить.";
  return "Держи технику и копи качественный объём.";
};

export const weekConclusion = (score: number) => {
  if (score >= 85) return "Отличная неделя. Можно аккуратно прогрессировать дальше.";
  if (score >= 70) return "Хорошая неделя. Есть небольшие просадки, но система работает.";
  if (score >= 50) return "Средняя неделя. Нужно улучшить сон, шаги или стабильность тренировок.";
  return "Неделя просела. Лучше не форсировать веса и восстановиться.";
};
