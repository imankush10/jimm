import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ActiveSetScreen.styles';

type ActiveSetHeaderProps = {
  exerciseName: string;
  canCompleteExercise: boolean;
  onBack: () => void;
  onComplete: () => void;
};

export default function ActiveSetHeader({
  exerciseName,
  canCompleteExercise,
  onBack,
  onComplete,
}: ActiveSetHeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.headerButton} onPress={onBack} accessibilityLabel="Back">
        <Ionicons name="chevron-back" size={18} color="#e5e7eb" />
      </TouchableOpacity>
      <Text style={styles.exerciseName} numberOfLines={1}>
        {exerciseName}
      </Text>
      <TouchableOpacity
        style={[styles.headerButton, !canCompleteExercise && styles.headerButtonDisabled]}
        onPress={onComplete}
        disabled={!canCompleteExercise}
        accessibilityLabel="Complete exercise">
        <Ionicons name="checkmark" size={18} color={canCompleteExercise ? '#22c55e' : '#555'} />
      </TouchableOpacity>
    </View>
  );
}
