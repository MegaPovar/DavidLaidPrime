import { addDays, parseISO } from "date-fns";
import { AppData, DailyRecoveryLog, ExerciseLog, WorkoutSession } from "../types";
import { workoutTemplates } from "../data/workoutPlan";
import { currentWeekStart, getWeekDays, isoDate } from "../utils/dates";

const STORAGE_KEY = "muscle-os:v3";
const LEGACY_STORAGE_KEYS = ["muscle-os:v1", "muscle-os:v2"];

const makeExerciseLog = (templateId: string): ExerciseLog[] => {
  const template = workoutTemplates.find((item) => item.id === templateId)!;
  return template.exercises.map((exercise) => ({
    exerciseId: exercise.id,
    comment: "",
    sets: Array.from({ length: exercise.targetSets }, () => ({
      weight: 0,
      reps: exercise.minReps,
      rir: exercise.targetRirMax,
      completed: false,
    })),
  }));
};

const makeSession = (templateId: string, date: string, index: number): WorkoutSession => ({
  id: `${date}-${templateId}-${index}`,
  templateId,
  date,
  status: "planned",
  exerciseLogs: makeExerciseLog(templateId),
  notes: "",
});

const makeRecovery = (date: string): DailyRecoveryLog => ({
  date,
  sleepHours: 0,
  sleepQuality: 0,
  steps: 0,
  energy: 0,
  mood: 0,
  bodyWeight: 0,
  comment: "",
});

export const createInitialData = (): AppData => {
  const weekStart = currentWeekStart();
  const dates = getDefaultTrainingDates(weekStart);

  return {
    templates: workoutTemplates,
    sessions: [
      makeSession("upper-a", dates[0], 0),
      makeSession("lower-shoulders", dates[1], 1),
      makeSession("upper-b-leg-finisher", dates[2], 2),
    ],
    recoveryLogs: createWeekRecovery(weekStart),
    settings: {
      sleepGoal: 8,
      stepsGoal: 8000,
      workoutsPerWeek: 3,
    },
  };
};

export const getDefaultTrainingDates = (weekStart: string) => {
  const start = parseISO(weekStart);
  return [isoDate(start), isoDate(addDays(start, 2)), isoDate(addDays(start, 4))];
};

export const createWeekSessions = (weekStart: string) => {
  const dates = getDefaultTrainingDates(weekStart);
  return [
    makeSession("upper-a", dates[0], 0),
    makeSession("lower-shoulders", dates[1], 1),
    makeSession("upper-b-leg-finisher", dates[2], 2),
  ];
};

export const createWeekRecovery = (weekStart: string) =>
  getWeekDays(weekStart).map((day) => makeRecovery(day.date));

export const ensureWeekData = (data: AppData, weekStart: string): AppData => {
  const weekDates = getWeekDays(weekStart).map((day) => day.date);
  const hasWeekSessions = data.sessions.some((session) => weekDates.includes(session.date));
  const missingRecovery = weekDates.filter((date) => !data.recoveryLogs.some((log) => log.date === date));
  return {
    ...data,
    templates: data.templates.length ? data.templates : workoutTemplates,
    sessions: hasWeekSessions ? data.sessions : [...data.sessions, ...createWeekSessions(weekStart)],
    recoveryLogs: [...data.recoveryLogs, ...missingRecovery.map((date) => makeRecovery(date))].sort((a, b) => a.date.localeCompare(b.date)),
  };
};

export const loadData = (): AppData => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return createInitialData();
  try {
    const parsed = JSON.parse(raw) as AppData;
    return ensureWeekData({ ...createInitialData(), ...parsed }, currentWeekStart());
  } catch {
    return createInitialData();
  }
};

export const saveData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const resetData = () => {
  localStorage.removeItem(STORAGE_KEY);
  LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  return createInitialData();
};
