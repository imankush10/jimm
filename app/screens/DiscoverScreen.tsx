import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../components/ExercisesListScreen.styles';

export default function DiscoverScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollContent}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Explore plans, coaches, and new ideas.</Text>
      </View>
    </SafeAreaView>
  );
}
