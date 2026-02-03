import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './ActiveSetScreen.styles';
import type { SetLog } from '../app/ActiveSetScreen.types';

type SetsOverviewProps = {
  sets: SetLog[];
  activeSetIndex: number;
  hintMessage: string | null;
  onSelect: (index: number) => void;
  onToggleComplete: (index: number) => void;
};

export default function SetsOverview({
  sets,
  activeSetIndex,
  hintMessage,
  onSelect,
  onToggleComplete,
}: SetsOverviewProps) {
  return (
    <View style={styles.setsOverview}>
      <Text style={styles.sectionTitle}>SETS</Text>
      {sets.map((set, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.setRow,
            index === activeSetIndex && styles.setRowActive,
            set.completed && styles.setRowCompleted,
          ]}
          onPress={() => onSelect(index)}>
          <View style={styles.setNumber}>
            <Text style={[styles.setNumberText, set.completed && styles.setNumberTextCompleted]}>
              {index + 1}
            </Text>
          </View>
          <View style={styles.setDetails}>
            {set.completed ? (
              <>
                <Text style={styles.setValueCompleted}>
                  {set.weight} kg × {set.reps} reps
                </Text>
                <View style={styles.rpeBadge}>
                  <Text style={styles.rpeBadgeText}>@{set.rpe}</Text>
                </View>
              </>
            ) : index === activeSetIndex ? (
              <Text style={styles.setValueActive}>— Active Set —</Text>
            ) : (
              <Text style={styles.setValueEmpty}>Not started</Text>
            )}
          </View>
          <TouchableOpacity
            style={[styles.checkmark, !set.completed && styles.checkmarkPending]}
            onPress={() => onToggleComplete(index)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityRole="button"
            accessibilityLabel={
              set.completed ? 'Mark set as not completed' : 'Mark set as completed'
            }>
            <Text style={[styles.checkmarkText, set.completed && styles.checkmarkTextDone]}>
              {set.completed ? '✓' : '○'}
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
      {!!hintMessage && <Text style={styles.hintText}>{hintMessage}</Text>}
    </View>
  );
}
