import { ScrollView, Keyboard, TouchableWithoutFeedback } from 'react-native';
import data from '../data/data.json';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActiveSetHeader from '../components/ActiveSetHeader';
import TargetInfoCard from '../components/TargetInfoCard';
import SetsOverview from '../components/SetsOverview';
import ActiveSetInputSection from '../components/ActiveSetInputSection';
import CompletedCard from '../components/CompletedCard';
import DiscardChangesModal from '../components/DiscardChangesModal';
import { styles } from '../components/ActiveSetScreen.styles';
import type { SetLog } from './ActiveSetScreen.types';
import type { Exercise } from './ExercisesListScreen.types';

type ActiveSetScreenProps = {
  onExit?: () => void;
  onCompleteExercise?: (exerciseId?: string) => void;
  exercise?: Exercise;
  exerciseId?: string;
};

const fallbackExercise = data.workouts[0]?.exercises?.[0];

export default function ActiveSetScreen({
  onExit,
  onCompleteExercise,
  exercise,
  exerciseId,
}: ActiveSetScreenProps) {
  const resolvedExercise = exercise ?? fallbackExercise;

  const initialSets = useMemo<SetLog[]>(() => {
    if (!resolvedExercise) return [];
    const baseLogs = resolvedExercise.set_logs?.length
      ? resolvedExercise.set_logs
      : Array.from({ length: resolvedExercise.sets ?? 0 }, () => ({
          weight: null,
          reps: null,
          rpe: null,
        }));

    return baseLogs.map(() => ({
      weight: null,
      reps: null,
      rpe: null,
      completed: false,
    }));
  }, [resolvedExercise]);

  // Initialize sets from exercise data
  const [sets, setSets] = useState<SetLog[]>(initialSets);
  const [activeSetIndex, setActiveSetIndex] = useState<number>(0);
  const [showDiscardModal, setShowDiscardModal] = useState<boolean>(false);
  const [exerciseCompleted, setExerciseCompleted] = useState<boolean>(false);
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSets(initialSets);
    setActiveSetIndex(0);
    setExerciseCompleted(false);
  }, [initialSets]);

  const currentSet = sets[activeSetIndex];
  const completedSets = sets.filter((s) => s.completed).length;
  const lastWorkout = resolvedExercise?.last_workout?.[activeSetIndex];
  const suggested = resolvedExercise?.suggested?.[activeSetIndex];

  const updateCurrentSet = (field: keyof SetLog, value: any) => {
    setSets((prev) =>
      prev.map((set, i) => (i === activeSetIndex ? { ...set, [field]: value } : set))
    );
  };

  const parseNumberInput = (text: string, allowDecimal: boolean) => {
    const cleaned = text.replace(allowDecimal ? /[^0-9.]/g : /[^0-9]/g, '');
    if (!cleaned) return null;
    const value = allowDecimal ? Number.parseFloat(cleaned) : Number.parseInt(cleaned, 10);
    return Number.isNaN(value) ? null : value;
  };

  const applySuggested = () => {
    if (!suggested) return;
    updateCurrentSet('weight', suggested.weight);
    updateCurrentSet('reps', suggested.reps);
  };

  const toggleSetComplete = (index: number) => {
    const target = sets[index];
    if (!target) return;
    if (target.weight == null || target.reps == null || target.rpe == null) {
      setHintMessage('Please fill weight, reps, and RPE first');
      if (hintTimer.current) clearTimeout(hintTimer.current);
      hintTimer.current = setTimeout(() => setHintMessage(null), 2000);
      return;
    }
    setSets((prev) => {
      const nextCompleted = !target.completed;
      const baseWeight = target.weight;
      const baseReps = target.reps;
      return prev.map((set, i) => {
        if (i === index) return { ...set, completed: nextCompleted };
        if (index === 0 && nextCompleted && (set.weight == null || set.reps == null)) {
          return {
            ...set,
            weight: set.weight ?? baseWeight,
            reps: set.reps ?? baseReps,
          };
        }
        return set;
      });
    });
  };

  const resetWorkout = () => {
    setSets(initialSets);
    setActiveSetIndex(0);
    setExerciseCompleted(false);
  };

  const canCompleteExercise = completedSets === sets.length;

  if (!resolvedExercise) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          scrollEnabled={false}
          bounces={false}
          alwaysBounceVertical={false}>
          <ActiveSetHeader
            exerciseName={resolvedExercise.name}
            canCompleteExercise={canCompleteExercise}
            onBack={() => setShowDiscardModal(true)}
            onComplete={() => {
              setExerciseCompleted(true);
              if (canCompleteExercise) {
                onCompleteExercise?.(exerciseId);
              }
            }}
          />

          <TargetInfoCard
            targetReps={resolvedExercise.target_reps}
            targetRpe={resolvedExercise.target_rpe}
            lastWorkout={lastWorkout}
          />

          <SetsOverview
            sets={sets}
            activeSetIndex={activeSetIndex}
            hintMessage={hintMessage}
            onSelect={setActiveSetIndex}
            onToggleComplete={toggleSetComplete}
          />

          <ActiveSetInputSection
            activeSetIndex={activeSetIndex}
            currentSet={currentSet}
            suggested={suggested}
            onApplySuggested={applySuggested}
            onUpdateSet={updateCurrentSet}
            parseNumberInput={parseNumberInput}
          />

          {exerciseCompleted && completedSets === sets.length && (
            <CompletedCard
              exerciseName={resolvedExercise.name}
              onNextExercise={() => onCompleteExercise?.(exerciseId)}
            />
          )}

          <DiscardChangesModal
            visible={showDiscardModal}
            onClose={() => setShowDiscardModal(false)}
            onDiscard={() => {
              resetWorkout();
              setShowDiscardModal(false);
              onExit?.();
            }}
          />
        </ScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
