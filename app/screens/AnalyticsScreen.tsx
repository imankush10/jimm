import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../components/ExercisesListScreen.styles';

export default function AnalyticsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollContent}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Progress, volume, and trends go here.</Text>
      </View>
    </SafeAreaView>
  );
}
