import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ExercisesListScreen.styles';

type DaySelectorProps = {
  dayLabel: string;
  subtitle: string;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

export default function DaySelector({
  dayLabel,
  subtitle,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: DaySelectorProps) {
  return (
    <View style={styles.daySelector}>
      <TouchableOpacity
        style={[styles.dayNavButton, !canGoPrev && styles.dayNavButtonDisabled]}
        onPress={onPrev}
        disabled={!canGoPrev}
        accessibilityRole="button"
        accessibilityLabel="Previous workout day">
        <Ionicons name="chevron-back" size={16} color="#9ca3af" />
      </TouchableOpacity>
      <View style={styles.dayCenter}>
        <Text style={styles.dayTitle}>{dayLabel}</Text>
        <Text style={styles.daySubtitle}>{subtitle}</Text>
      </View>
      <TouchableOpacity
        style={[styles.dayNavButton, !canGoNext && styles.dayNavButtonDisabled]}
        onPress={onNext}
        disabled={!canGoNext}
        accessibilityRole="button"
        accessibilityLabel="Next workout day">
        <Ionicons name="chevron-forward" size={16} color="#9ca3af" />
      </TouchableOpacity>
    </View>
  );
}
