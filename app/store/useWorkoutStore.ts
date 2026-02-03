import { create } from 'zustand';
import type { Exercise } from '../ExercisesListScreen.types';

type ActiveExercise = {
  exercise: Exercise;
  id: string;
};

type WorkoutState = {
  workoutStarted: boolean;
  completedExerciseIds: string[];
  activeExercise: ActiveExercise | null;
  startWorkout: () => void;
  endWorkout: () => void;
  setActiveExercise: (exercise: Exercise, id: string) => void;
  clearActiveExercise: () => void;
  markExerciseCompleted: (id: string) => void;
  resetCompletedExercises: () => void;
};

export const useWorkoutStore = create<WorkoutState>((set) => ({
  workoutStarted: false,
  completedExerciseIds: [],
  activeExercise: null,
  startWorkout: () => set({ workoutStarted: true }),
  endWorkout: () => set({ workoutStarted: false }),
  setActiveExercise: (exercise, id) => set({ activeExercise: { exercise, id } }),
  clearActiveExercise: () => set({ activeExercise: null }),
  markExerciseCompleted: (id) =>
    set((state) =>
      state.completedExerciseIds.includes(id)
        ? state
        : { completedExerciseIds: [...state.completedExerciseIds, id] }
    ),
  resetCompletedExercises: () => set({ completedExerciseIds: [] }),
}));
