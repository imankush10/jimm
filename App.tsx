import { StatusBar } from 'expo-status-bar';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ProgramStack from './app/navigation/ProgramStack';
import DiscoverScreen from './app/screens/DiscoverScreen';
import AnalyticsScreen from './app/screens/AnalyticsScreen';
import MoreScreen from './app/screens/MoreScreen';

import './global.css';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: { backgroundColor: '#0a0a0a', borderTopColor: '#222' },
            tabBarActiveTintColor: '#e5e7eb',
            tabBarInactiveTintColor: '#6b7280',
            tabBarIcon: ({ color, size }) => {
              const icon =
                route.name === 'Discover'
                  ? 'compass'
                  : route.name === 'Workout'
                  ? 'barbell'
                  : route.name === 'Analytics'
                  ? 'stats-chart'
                  : 'ellipsis-horizontal';
              return <Ionicons name={icon} size={size} color={color} />;
            },
          })}>
          <Tab.Screen name="Discover" component={DiscoverScreen} />
          <Tab.Screen name="Workout" component={ProgramStack} />
          <Tab.Screen name="Analytics" component={AnalyticsScreen} />
          <Tab.Screen name="More" component={MoreScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </>
  );
}
