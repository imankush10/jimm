export type SetLog = {
  weight: number | null;
  reps: number | null;
  rpe: number | null;
  completed: boolean;
};

export type LastWorkoutSet = {
  weight: number;
  reps: number;
  rpe: number;
};

export type SuggestedSet = {
  weight: number;
  reps: number;
};
