import { Text, View } from 'react-native';
import { styles } from './ExercisesListScreen.styles';

type WorkoutSummaryCardProps = {
  completedCount: number;
  totalExercises: number;
};

export default function WorkoutSummaryCard({
  completedCount,
  totalExercises,
}: WorkoutSummaryCardProps) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>Workout progress</Text>
      <Text style={styles.summaryText}>
        {completedCount}/{totalExercises} exercises completed
      </Text>
    </View>
  );
}
