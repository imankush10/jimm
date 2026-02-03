import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './ActiveSetScreen.styles';
import type { SetLog, SuggestedSet } from '../app/ActiveSetScreen.types';

type ActiveSetInputSectionProps = {
  activeSetIndex: number;
  currentSet: SetLog;
  suggested?: SuggestedSet | null;
  onApplySuggested: () => void;
  onUpdateSet: (field: keyof SetLog, value: number | null) => void;
  parseNumberInput: (text: string, allowDecimal: boolean) => number | null;
};

export default function ActiveSetInputSection({
  activeSetIndex,
  currentSet,
  suggested,
  onApplySuggested,
  onUpdateSet,
  parseNumberInput,
}: ActiveSetInputSectionProps) {
  return (
    <View style={styles.inputSection}>
      <Text style={styles.sectionTitle}>SET {activeSetIndex + 1} INPUT</Text>

      {suggested && (
        <View style={styles.suggestedRow}>
          <View style={styles.suggestedInfo}>
            <Text style={styles.suggestedLabel}>Suggested</Text>
            <Text style={styles.suggestedValue}>
              {suggested.weight} kg × {suggested.reps} reps
            </Text>
          </View>
          <TouchableOpacity style={styles.suggestedAction} onPress={onApplySuggested}>
            <Text style={styles.suggestedActionText}>Use</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Weight (kg)</Text>
        <View style={styles.inputRow}>
          <TouchableOpacity
            style={styles.adjustBtn}
            onPress={() => onUpdateSet('weight', Math.max(0, (currentSet.weight || 0) - 2.5))}>
            <Text style={styles.adjustBtnText}>−2.5</Text>
          </TouchableOpacity>
          <View style={styles.valueDisplay}>
            <TextInput
              style={styles.valueText}
              value={currentSet.weight != null ? String(currentSet.weight) : ''}
              placeholder="—"
              placeholderTextColor="#555"
              keyboardType="decimal-pad"
              onChangeText={(text) => onUpdateSet('weight', parseNumberInput(text, true))}
            />
          </View>
          <TouchableOpacity
            style={styles.adjustBtn}
            onPress={() => onUpdateSet('weight', (currentSet.weight || 0) + 2.5)}>
            <Text style={styles.adjustBtnText}>+2.5</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Reps</Text>
        <View style={styles.inputRow}>
          <TouchableOpacity
            style={styles.adjustBtn}
            onPress={() => onUpdateSet('reps', Math.max(1, (currentSet.reps || 0) - 1))}>
            <Text style={styles.adjustBtnText}>−</Text>
          </TouchableOpacity>
          <View style={styles.valueDisplay}>
            <TextInput
              style={styles.valueText}
              value={currentSet.reps != null ? String(currentSet.reps) : ''}
              placeholder="—"
              placeholderTextColor="#555"
              keyboardType="number-pad"
              onChangeText={(text) => onUpdateSet('reps', parseNumberInput(text, false))}
            />
          </View>
          <TouchableOpacity
            style={styles.adjustBtn}
            onPress={() => onUpdateSet('reps', (currentSet.reps || 0) + 1)}>
            <Text style={styles.adjustBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>RPE</Text>
        <View style={styles.rpeGrid}>
          {[6, 7, 8, 9, 10].map((val) => (
            <TouchableOpacity
              key={val}
              style={[styles.rpeBtn, currentSet.rpe === val && styles.rpeBtnActive]}
              onPress={() => onUpdateSet('rpe', val)}>
              <Text style={[styles.rpeBtnText, currentSet.rpe === val && styles.rpeBtnTextActive]}>
                {val}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}
