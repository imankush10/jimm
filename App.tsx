import { StatusBar } from 'expo-status-bar';
import ActiveSetScreen from './app/ActiveSetScreen';
import ExercisesListScreen from './app/ExercisesListScreen';
import { useState } from 'react';
import type { Exercise } from './app/ExercisesListScreen.types';

import './global.css';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<'list' | 'active'>('list');
  const [workoutStarted, setWorkoutStarted] = useState(false);
  const [activeExercise, setActiveExercise] = useState<{
    exercise: Exercise;
    id: string;
  } | null>(null);
  const [completedExerciseIds, setCompletedExerciseIds] = useState<Set<string>>(new Set());

  const handleStartExercise = (exercise: Exercise, id: string) => {
    setActiveExercise({ exercise, id });
    setActiveScreen('active');
  };

  const handleExitExercise = () => {
    setActiveScreen('list');
  };

  const handleCompleteExercise = (exerciseId?: string) => {
    if (exerciseId) {
      setCompletedExerciseIds((prev) => {
        const next = new Set(prev);
        next.add(exerciseId);
        return next;
      });
    }
    setActiveScreen('list');
  };

  return (
    <>
      {activeScreen === 'list' ? (
        <ExercisesListScreen
          onStartExercise={handleStartExercise}
          workoutStarted={workoutStarted}
          completedExerciseIds={completedExerciseIds}
          onStartWorkout={() => setWorkoutStarted(true)}
          onEndWorkout={() => setWorkoutStarted(false)}
        />
      ) : (
        <ActiveSetScreen
          exercise={activeExercise?.exercise}
          exerciseId={activeExercise?.id}
          onExit={handleExitExercise}
          onCompleteExercise={handleCompleteExercise}
        />
      )}
      <StatusBar style="light" />
    </>
  );
}
