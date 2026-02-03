import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ExercisesListScreen from '../ExercisesListScreen';
import ActiveSetScreen from '../ActiveSetScreen';
import { useWorkoutStore } from '../store/useWorkoutStore';
import type { Exercise } from '../ExercisesListScreen.types';

export type ProgramStackParamList = {
  ProgramDetail: undefined;
  ActiveSet: undefined;
};

const Stack = createNativeStackNavigator<ProgramStackParamList>();

export default function ProgramStack() {
  const activeExercise = useWorkoutStore((state) => state.activeExercise);
  const setActiveExercise = useWorkoutStore((state) => state.setActiveExercise);
  const clearActiveExercise = useWorkoutStore((state) => state.clearActiveExercise);
  const markExerciseCompleted = useWorkoutStore((state) => state.markExerciseCompleted);

  const handleStartExercise = (exercise: Exercise, id: string, navigation: any) => {
    setActiveExercise(exercise, id);
    navigation.navigate('ActiveSet');
  };

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProgramDetail">
        {({ navigation }) => (
          <ExercisesListScreen
            onStartExercise={(exercise, id) => handleStartExercise(exercise, id, navigation)}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="ActiveSet">
        {({ navigation }) => (
          <ActiveSetScreen
            exercise={activeExercise?.exercise}
            exerciseId={activeExercise?.id}
            onExit={() => {
              clearActiveExercise();
              navigation.goBack();
            }}
            onCompleteExercise={(exerciseId) => {
              if (exerciseId) markExerciseCompleted(exerciseId);
              clearActiveExercise();
              navigation.goBack();
            }}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
