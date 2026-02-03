import {
  ScrollView,
  View,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMemo, useState } from 'react';
import data from '../data/data.json';
import { styles } from '../components/ExercisesListScreen.styles';
import ExerciseCard from '../components/ExerciseCard';
import type { Exercise, ProgramData, SetEntry, Workout } from './ExercisesListScreen.types';
import { Ionicons } from '@expo/vector-icons';

type ExercisesListScreenProps = {
  onStartExercise?: (exercise: Exercise, id: string) => void;
  workoutStarted: boolean;
  completedExerciseIds: Set<string>;
  onStartWorkout: () => void;
  onEndWorkout: () => void;
};

const program = data as ProgramData;

export default function ExercisesListScreen({
  onStartExercise,
  workoutStarted,
  completedExerciseIds,
  onStartWorkout,
  onEndWorkout,
}: ExercisesListScreenProps) {
  const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [showEndModal, setShowEndModal] = useState(false);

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
  const totalExercises = selectedWorkout?.exercises?.length ?? 0;
  const completedCount = selectedWorkout
    ? selectedWorkout.exercises.reduce((acc, _exercise, index) => {
        const id = `${activeIndex}-${index}`;
        return completedExerciseIds.has(id) ? acc + 1 : acc;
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
      onEndWorkout();
      return;
    }
    if (hasIncomplete) {
      setShowEndModal(true);
      return;
    }
    onEndWorkout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <View style={styles.header}>
              <Text style={styles.title}>{program.program_name}</Text>
              <Text style={styles.subtitle}>{program.schedule_overview}</Text>
            </View>
            {!workoutStarted && workouts.length > 0 && (
              <View style={styles.daySelector}>
                <TouchableOpacity
                  style={[styles.dayNavButton, activeIndex === 0 && styles.dayNavButtonDisabled]}
                  onPress={() => setSelectedWorkoutIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  accessibilityRole="button"
                  accessibilityLabel="Previous workout day">
                  <Ionicons name="chevron-back" size={16} color="#9ca3af" />
                </TouchableOpacity>
                <View style={styles.dayCenter}>
                  <Text style={styles.dayTitle}>{selectedWorkout?.day ?? '—'}</Text>
                  <Text style={styles.daySubtitle}>{selectedWorkout?.type ?? ''}</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.dayNavButton,
                    activeIndex === workouts.length - 1 && styles.dayNavButtonDisabled,
                  ]}
                  onPress={() =>
                    setSelectedWorkoutIndex((prev) => Math.min(workouts.length - 1, prev + 1))
                  }
                  disabled={activeIndex === workouts.length - 1}
                  accessibilityRole="button"
                  accessibilityLabel="Next workout day">
                  <Ionicons name="chevron-forward" size={16} color="#9ca3af" />
                </TouchableOpacity>
              </View>
            )}

            {!workoutStarted ? (
              <>
                <Text style={styles.modeHint}>{viewHint}</Text>
                {selectedWorkout ? (
                  <View>
                    <View style={styles.sectionHeader}>
                      <Text style={styles.sectionTitle}>{selectedWorkout.day.toUpperCase()}</Text>
                      <Text style={styles.sectionSubtitle}>{selectedWorkout.type}</Text>
                    </View>
                    {isRestDay ? (
                      <View style={styles.restCard}>
                        <Text style={styles.restTitle}>Rest day</Text>
                        <Text style={styles.restBody}>
                          Take it easy today. Light walk, mobility, and sleep = gains.
                        </Text>
                      </View>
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
                            onToggle={() => toggleExpanded(id)}
                            onStart={() => handleStartExercise(exercise, id)}
                          />
                        );
                      })
                    )}
                  </View>
                ) : null}
                <View style={styles.bottomCtaSpacer} />
              </>
            ) : (
              <>
                {selectedWorkout ? (
                  <View>
                    <View style={styles.summaryCard}>
                      <Text style={styles.summaryTitle}>Workout progress</Text>
                      <Text style={styles.summaryText}>
                        {completedCount}/{totalExercises} exercises completed
                      </Text>
                    </View>
                    <View style={styles.sectionHeader}>
                      <Text style={styles.sectionTitle}>{selectedWorkout.day.toUpperCase()}</Text>
                      <Text style={styles.sectionSubtitle}>{selectedWorkout.type}</Text>
                    </View>
                    {isRestDay ? (
                      <View style={styles.restCard}>
                        <Text style={styles.restTitle}>Rest day</Text>
                        <Text style={styles.restBody}>
                          Recovery is part of the plan. You’re still training.
                        </Text>
                      </View>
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
                            completed={completedExerciseIds.has(id)}
                            onToggle={() => undefined}
                            onStart={() => handleStartExercise(exercise, id)}
                          />
                        );
                      })
                    )}
                  </View>
                ) : null}
                <View style={styles.bottomCtaSpacer} />
              </>
            )}
          </ScrollView>
          {!workoutStarted ? (
            <View style={styles.bottomCta}>
              <TouchableOpacity
                style={[styles.bottomCtaButton, isRestDay && styles.bottomCtaButtonDisabled]}
                onPress={isRestDay ? undefined : onStartWorkout}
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
      <Modal
        visible={showEndModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowEndModal(false)}>
        <TouchableWithoutFeedback onPress={() => setShowEndModal(false)}>
          <View style={styles.modalBackdrop}>
            <TouchableWithoutFeedback>
              <View style={styles.modalCard}>
                <Text style={styles.modalTitle}>End workout?</Text>
                <Text style={styles.modalBody}>
                  You still have incomplete exercises. End anyway?
                </Text>
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => setShowEndModal(false)}>
                    <Text style={styles.modalButtonText}>Keep Going</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalButtonDanger]}
                    onPress={() => {
                      setShowEndModal(false);
                      onEndWorkout();
                    }}>
                    <Text style={styles.modalButtonTextDanger}>End Workout</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}
