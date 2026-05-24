import { addDays, parseISO, subDays } from "date-fns";
import { AppData, DailyRecoveryLog, ExerciseLog, WorkoutSession } from "../types";
import { workoutTemplates } from "../data/workoutPlan";
import { currentWeekStart, isoDate } from "../utils/dates";

const STORAGE_KEY = "muscle-os:v1";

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

const makeRecovery = (date: string, index: number): DailyRecoveryLog => ({
  date,
  sleepHours: [7.5, 8, 6.5, 7, 8.2, 7.2, 7.8][index] ?? 7.5,
  sleepQuality: [8, 8, 6, 7, 9, 7, 8][index] ?? 7,
  steps: [8200, 9300, 6700, 10400, 7900, 11200, 7600][index] ?? 8000,
  energy: [8, 7, 6, 8, 9, 7, 8][index] ?? 7,
  mood: [8, 8, 6, 7, 9, 7, 8][index] ?? 7,
  bodyWeight: 82 + index * 0.05,
  comment: "",
});

export const createInitialData = (): AppData => {
  const start = parseISO(currentWeekStart());
  const dates = [isoDate(start), isoDate(addDays(start, 2)), isoDate(addDays(start, 4))];
  const previous = isoDate(subDays(start, 3));
  const previousSession = makeSession("upper-b-leg-finisher", previous, 9);
  previousSession.status = "completed";
  previousSession.exerciseLogs = previousSession.exerciseLogs.map((log, i) => ({
    ...log,
    sets: log.sets.map((set) => ({ ...set, weight: i < 2 ? 45 + i * 10 : 20 + i * 2.5, reps: set.reps + 1, rir: 1, completed: true })),
  }));

  return {
    templates: workoutTemplates,
    sessions: [
      makeSession("upper-a", dates[0], 0),
      makeSession("lower-shoulders", dates[1], 1),
      makeSession("upper-b-leg-finisher", dates[2], 2),
      previousSession,
    ],
    recoveryLogs: Array.from({ length: 7 }, (_, index) => makeRecovery(isoDate(addDays(start, index)), index)),
    settings: {
      sleepGoal: 8,
      stepsGoal: 8000,
      workoutsPerWeek: 3,
    },
  };
};

export const loadData = (): AppData => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return createInitialData();
  try {
    const parsed = JSON.parse(raw) as AppData;
    return { ...createInitialData(), ...parsed };
  } catch {
    return createInitialData();
  }
};

export const saveData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const resetData = () => {
  localStorage.removeItem(STORAGE_KEY);
  return createInitialData();
};
