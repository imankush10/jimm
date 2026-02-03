import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './ActiveSetScreen.styles';

type CompletedCardProps = {
  exerciseName: string;
  onNextExercise?: () => void;
};

export default function CompletedCard({ exerciseName, onNextExercise }: CompletedCardProps) {
  return (
    <View style={styles.completedCard}>
      <Text style={styles.completedTitle}>🎉 Exercise Complete!</Text>
      <Text style={styles.completedSubtitle}>Great work on {exerciseName}</Text>
      <TouchableOpacity style={styles.nextExerciseBtn} onPress={onNextExercise}>
        <Text style={styles.nextExerciseBtnText}>Next Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}
