import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ExercisesListScreen.styles';
import type { Exercise, SetEntry } from '../app/ExercisesListScreen.types';

type Mode = 'workout' | 'view';

type ExerciseCardProps = {
  exercise: Exercise;
  mode: Mode;
  expanded: boolean;
  displaySets: SetEntry[];
  completed?: boolean;
  disablePress?: boolean;
  onToggle: () => void;
  onStart: () => void;
};

const formatValue = (value: number | null, suffix?: string) => {
  if (value == null) return '—';
  return suffix ? `${value} ${suffix}` : `${value}`;
};

export default function ExerciseCard({
  exercise,
  mode,
  expanded,
  displaySets,
  completed = false,
  disablePress = false,
  onToggle,
  onStart,
}: ExerciseCardProps) {
  const handlePress = () => {
    if (disablePress) return;
    if (mode === 'view') {
      onToggle();
    } else {
      onStart();
    }
  };

  return (
    <View style={styles.card}>
      <Pressable
        onPress={handlePress}
        disabled={disablePress}
        delayPressIn={150}
        pressRetentionOffset={{ top: 2, bottom: 2, left: 2, right: 2 }}
        accessibilityRole="button"
        accessibilityLabel={mode === 'view' ? 'Toggle exercise details' : 'Start exercise workout'}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {exercise.name}
          </Text>
          {mode === 'workout' ? (
            <View style={[styles.workoutCheck, completed && styles.workoutCheckDone]}>
              <Text style={[styles.workoutCheckText, completed && styles.workoutCheckTextDone]}>
                {completed ? '✓' : '○'}
              </Text>
            </View>
          ) : (
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#9ca3af"
              style={styles.chevron}
            />
          )}
        </View>
        <View style={styles.cardMeta}>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>{exercise.sets} sets</Text>
          </View>
          <Text style={styles.targetText}>
            {exercise.target_reps} reps @ RPE {exercise.target_rpe}
          </Text>
        </View>
      </Pressable>

      {mode === 'view' && expanded && (
        <View style={styles.setList}>
          {displaySets.map((set, index) => (
            <View key={index} style={styles.setRow}>
              <Text style={styles.setLabel}>Set {index + 1}</Text>
              <Text style={styles.setValue}>
                {formatValue(set.weight, 'kg')} × {formatValue(set.reps, 'reps')} @{' '}
                {formatValue(set.rpe)}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
