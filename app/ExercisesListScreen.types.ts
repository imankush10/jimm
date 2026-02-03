export type SetEntry = {
  weight: number | null;
  reps: number | null;
  rpe: number | null;
};

export type SuggestedEntry = {
  weight: number;
  reps: number;
};

export type Exercise = {
  name: string;
  sets: number;
  target_reps: string;
  target_rpe: string;
  note?: string;
  set_logs: SetEntry[];
  last_workout?: SetEntry[];
  suggested?: SuggestedEntry[];
};

export type Workout = {
  day: string;
  type: string;
  exercises: Exercise[];
};

export type ProgramData = {
  program_name: string;
  schedule_overview: string;
  workouts: Workout[];
};
