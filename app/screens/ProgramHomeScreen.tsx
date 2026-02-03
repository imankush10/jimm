import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../components/ExercisesListScreen.styles';

type ProgramHomeScreenProps = {
  onOpenProgram: () => void;
};

export default function ProgramHomeScreen({ onOpenProgram }: ProgramHomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollContent}>
        <Text style={styles.title}>Program</Text>
        <Text style={styles.subtitle}>Your current training plan</Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>ShakyShaky Upper Bias</Text>
          <Text style={styles.summaryText}>4-day split • Strength + Volume</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Next up</Text>
          <Text style={styles.summaryText}>Monday • Push A (Chest Strength)</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Weekly focus</Text>
          <Text style={styles.summaryText}>Progressive overload + quality reps</Text>
        </View>

        <TouchableOpacity style={styles.bottomCtaButton} onPress={onOpenProgram}>
          <Text style={styles.bottomCtaText}>Open Program</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
