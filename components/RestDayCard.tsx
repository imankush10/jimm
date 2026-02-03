import { Text, View } from 'react-native';
import { styles } from './ExercisesListScreen.styles';

type RestDayCardProps = {
  title?: string;
  message: string;
};

export default function RestDayCard({ title = 'Rest day', message }: RestDayCardProps) {
  return (
    <View style={styles.restCard}>
      <Text style={styles.restTitle}>{title}</Text>
      <Text style={styles.restBody}>{message}</Text>
    </View>
  );
}
