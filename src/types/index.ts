export type WorkoutStatus = "planned" | "completed" | "skipped" | "moved";

export interface ExerciseTemplate {
  id: string;
  name: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  targetSets: number;
  minReps: number;
  maxReps: number;
  targetRirMin: number;
  targetRirMax: number;
  notes?: string;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  description: string;
  exercises: ExerciseTemplate[];
}

export interface SetLog {
  weight: number;
  reps: number;
  rir: number;
  completed: boolean;
}

export interface ExerciseLog {
  exerciseId: string;
  sets: SetLog[];
  comment: string;
  skipped?: boolean;
}

export interface WorkoutSession {
  id: string;
  templateId: string;
  date: string;
  status: WorkoutStatus;
  exerciseLogs: ExerciseLog[];
  notes: string;
}

export interface DailyRecoveryLog {
  date: string;
  sleepHours: number;
  sleepQuality: number;
  steps: number;
  energy: number;
  mood: number;
  bodyWeight: number;
  comment: string;
}

export interface WeeklyReview {
  weekStart: string;
  plannedWorkouts: number;
  completedWorkouts: number;
  averageSleep: number;
  averageSteps: number;
  averageEnergy: number;
  weeklyScore: number;
}

export interface UserSettings {
  sleepGoal: number;
  stepsGoal: number;
  workoutsPerWeek: number;
}

export interface AppData {
  templates: WorkoutTemplate[];
  sessions: WorkoutSession[];
  recoveryLogs: DailyRecoveryLog[];
  settings: UserSettings;
}

export type Page = "dashboard" | "calendar" | "workout" | "recovery" | "review" | "settings";
