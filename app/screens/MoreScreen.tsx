import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../components/ExercisesListScreen.styles';

export default function MoreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollContent}>
        <Text style={styles.title}>More</Text>
        <Text style={styles.subtitle}>Settings, profile, and preferences.</Text>
      </View>
    </SafeAreaView>
  );
}
