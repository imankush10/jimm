import {
  ScrollView,
  View,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMemo, useState } from 'react';
import data from '../data/data.json';
import { styles } from '../components/ExercisesListScreen.styles';
import ExerciseCard from '../components/ExerciseCard';
import type { Exercise, ProgramData, SetEntry, Workout } from './ExercisesListScreen.types';
import { useWorkoutStore } from './store/useWorkoutStore';
import EndWorkoutModal from '../components/EndWorkoutModal';
import DaySelector from '../components/DaySelector';
import RestDayCard from '../components/RestDayCard';

type ExercisesListScreenProps = {
  onStartExercise?: (exercise: Exercise, id: string) => void;
};

const program = data as ProgramData;

export default function ExercisesListScreen({
  onStartExercise,
}: ExercisesListScreenProps) {
  const workoutStarted = useWorkoutStore((state) => state.workoutStarted);
  const completedExerciseIds = useWorkoutStore((state) => state.completedExerciseIds);
  const startWorkout = useWorkoutStore((state) => state.startWorkout);
  const endWorkout = useWorkoutStore((state) => state.endWorkout);
  const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [showEndModal, setShowEndModal] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const workouts = program.workouts ?? [];

  const viewHint = 'Tap an exercise to view all set results.';

  const getDisplaySets = (exercise: Exercise): SetEntry[] => {
    if (exercise.last_workout && exercise.last_workout.length > 0) {
      return exercise.last_workout;
    }
    if (exercise.set_logs && exercise.set_logs.length > 0) {
      return exercise.set_logs;
    }
    return Array.from({ length: exercise.sets }, () => ({ weight: null, reps: null, rpe: null }));
  };

  const setsCache = useMemo(() => {
    const cache = new Map<string, SetEntry[]>();
    workouts.forEach((workout, workoutIndex) => {
      workout.exercises.forEach((exercise, exerciseIndex) => {
        const id = `${workoutIndex}-${exerciseIndex}`;
        cache.set(id, getDisplaySets(exercise));
      });
    });
    return cache;
  }, [workouts]);

  const activeIndex = Math.min(selectedWorkoutIndex, Math.max(workouts.length - 1, 0));
  const selectedWorkout = workouts[activeIndex];
  const isRestDay = (selectedWorkout?.exercises?.length ?? 0) === 0;
  const ctaText = isRestDay ? 'REST DAY — RECOVER & RECHARGE' : 'START WORKOUT';
  const completedSet = useMemo(() => new Set(completedExerciseIds), [completedExerciseIds]);
  const totalExercises = selectedWorkout?.exercises?.length ?? 0;
  const completedCount = selectedWorkout
    ? selectedWorkout.exercises.reduce((acc, _exercise, index) => {
        const id = `${activeIndex}-${index}`;
        return completedSet.has(id) ? acc + 1 : acc;
      }, 0)
    : 0;
  const hasIncomplete = completedCount < totalExercises;

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleStartExercise = (exercise: Exercise, id: string) => {
    onStartExercise?.(exercise, id);
  };

  const handleEndWorkout = () => {
    if (isRestDay || totalExercises === 0) {
      endWorkout();
      return;
    }
    if (hasIncomplete) {
      setShowEndModal(true);
      return;
    }
    endWorkout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{ flex: 1 }}>
          <View style={[styles.scrollContent, { flex: 1 }]}>
            <View style={styles.header}>
              <Text style={styles.title}>{program.program_name}</Text>
              <Text style={styles.subtitle}>{program.schedule_overview}</Text>
            </View>
            {!workoutStarted && workouts.length > 0 && (
              <DaySelector
                dayLabel={selectedWorkout?.day ?? '—'}
                subtitle={selectedWorkout?.type ?? ''}
                canGoPrev={activeIndex > 0}
                canGoNext={activeIndex < workouts.length - 1}
                onPrev={() => setSelectedWorkoutIndex((prev) => Math.max(0, prev - 1))}
                onNext={() =>
                  setSelectedWorkoutIndex((prev) => Math.min(workouts.length - 1, prev + 1))
                }
              />
            )}

            {!workoutStarted ? (
              <>
                <Text style={styles.modeHint}>{viewHint}</Text>
                {selectedWorkout ? (
                  <>
                    <View style={styles.sectionHeader}>
                      <Text style={styles.sectionTitle}>{selectedWorkout.day.toUpperCase()}</Text>
                      <Text style={styles.sectionSubtitle}>{selectedWorkout.type}</Text>
                    </View>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      keyboardShouldPersistTaps="handled"
                      style={styles.exerciseList}
                      contentContainerStyle={styles.exerciseListContent}
                      onScrollBeginDrag={() => setIsScrolling(true)}
                      onScrollEndDrag={() => setIsScrolling(false)}
                      onMomentumScrollEnd={() => setIsScrolling(false)}>
                      {isRestDay ? (
                        <RestDayCard message="Take it easy today. Light walk, mobility, and sleep = gains." />
                      ) : (
                        selectedWorkout.exercises.map((exercise, exerciseIndex) => {
                          const id = `${activeIndex}-${exerciseIndex}`;
                          return (
                            <ExerciseCard
                              key={id}
                              exercise={exercise}
                              mode="view"
                              expanded={expandedIds.has(id)}
                              displaySets={setsCache.get(`${activeIndex}-${exerciseIndex}`) ?? []}
                              disablePress={isScrolling}
                              onToggle={() => toggleExpanded(id)}
                              onStart={() => handleStartExercise(exercise, id)}
                            />
                          );
                        })
                      )}
                    </ScrollView>
                  </>
                ) : null}
              </>
            ) : (
              <>
                {selectedWorkout ? (
                  <>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      keyboardShouldPersistTaps="handled"
                      style={styles.exerciseList}
                      contentContainerStyle={styles.exerciseListContent}
                      onScrollBeginDrag={() => setIsScrolling(true)}
                      onScrollEndDrag={() => setIsScrolling(false)}
                      onMomentumScrollEnd={() => setIsScrolling(false)}>
                      {isRestDay ? (
                        <RestDayCard message="Recovery is part of the plan. You’re still training." />
                      ) : (
                        selectedWorkout.exercises.map((exercise, exerciseIndex) => {
                          const id = `${activeIndex}-${exerciseIndex}`;
                          return (
                            <ExerciseCard
                              key={id}
                              exercise={exercise}
                              mode="workout"
                              expanded={false}
                              displaySets={[]}
                              completed={completedSet.has(id)}
                              disablePress={isScrolling}
                              onToggle={() => undefined}
                              onStart={() => handleStartExercise(exercise, id)}
                            />
                          );
                        })
                      )}
                    </ScrollView>
                  </>
                ) : null}
              </>
            )}
          </View>
          {!workoutStarted ? (
            <View style={styles.bottomCta}>
              <TouchableOpacity
                style={[styles.bottomCtaButton, isRestDay && styles.bottomCtaButtonDisabled]}
                onPress={isRestDay ? undefined : startWorkout}
                disabled={isRestDay}
                accessibilityRole="button"
                accessibilityLabel="Start workout">
                <Text style={[styles.bottomCtaText, isRestDay && styles.bottomCtaTextDisabled]}>
                  {ctaText}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.bottomCta}>
              <View style={styles.bottomCtaRow}>
                <TouchableOpacity
                  style={styles.endWorkoutButton}
                  onPress={handleEndWorkout}
                  accessibilityRole="button"
                  accessibilityLabel="End workout">
                  <Text style={styles.endWorkoutText}>END WORKOUT</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
      <EndWorkoutModal
        visible={showEndModal}
        onClose={() => setShowEndModal(false)}
        onConfirm={() => {
          setShowEndModal(false);
          endWorkout();
        }}
      />
    </SafeAreaView>
  );
}
