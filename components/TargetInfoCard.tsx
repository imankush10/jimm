import { Text, View } from 'react-native';
import { styles } from './ActiveSetScreen.styles';
import type { LastWorkoutSet } from '../app/ActiveSetScreen.types';

type TargetInfoCardProps = {
  targetReps: number;
  targetRpe: number;
  lastWorkout?: LastWorkoutSet | null;
};

export default function TargetInfoCard({
  targetReps,
  targetRpe,
  lastWorkout,
}: TargetInfoCardProps) {
  const lastWorkoutText =
    lastWorkout?.weight != null && lastWorkout?.reps != null && lastWorkout?.rpe != null
      ? `${lastWorkout.weight} kg × ${lastWorkout.reps} @${lastWorkout.rpe}`
      : '—';

  return (
    <View style={styles.targetCard}>
      <View style={styles.targetRow}>
        <Text style={styles.targetLabel}>TARGET</Text>
        <Text style={styles.targetValue}>
          {targetReps} reps @ RPE {targetRpe}
        </Text>
      </View>
      <View style={styles.lastWorkoutRow}>
        <Text style={styles.lastLabel}>Last workout:</Text>
        <Text style={styles.lastValue}>{lastWorkoutText}</Text>
      </View>
    </View>
  );
}
