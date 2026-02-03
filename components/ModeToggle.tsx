import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './ExercisesListScreen.styles';

type Mode = 'workout' | 'view';

type ModeToggleProps = {
  mode: Mode;
  onChange: (mode: Mode) => void;
};

export default function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <View style={styles.modeToggle}>
      <TouchableOpacity
        style={[styles.modeButton, mode === 'workout' && styles.modeButtonActive]}
        onPress={() => onChange('workout')}
        accessibilityRole="button"
        accessibilityLabel="Workout mode">
        <Text style={[styles.modeButtonText, mode === 'workout' && styles.modeButtonTextActive]}>
          WORKOUT
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.modeButton, mode === 'view' && styles.modeButtonActive]}
        onPress={() => onChange('view')}
        accessibilityRole="button"
        accessibilityLabel="View mode">
        <Text style={[styles.modeButtonText, mode === 'view' && styles.modeButtonTextActive]}>
          VIEW
        </Text>
      </TouchableOpacity>
    </View>
  );
}
