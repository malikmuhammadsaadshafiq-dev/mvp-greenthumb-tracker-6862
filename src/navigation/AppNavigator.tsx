import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationProp } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import PlantDetailScreen from '../screens/PlantDetailScreen';
import AddPlantScreen from '../screens/AddPlantScreen';
import CareLogScreen from '../screens/CareLogScreen';

export type RootStackParamList = {
  Home: undefined;
  PlantDetail: { plantId: string };
  AddPlant: { plantId?: string } | undefined;
  CareLog: { plantId: string };
};

export type NavigationProps = NavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0a0a0a' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
        contentStyle: { backgroundColor: '#0a0a0a' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'GreenThumb' }} />
      <Stack.Screen name="PlantDetail" component={PlantDetailScreen} options={{ title: 'Plant Details' }} />
      <Stack.Screen name="AddPlant" component={AddPlantScreen} options={{ title: 'Add Plant' }} />
      <Stack.Screen name="CareLog" component={CareLogScreen} options={{ title: 'Care Log' }} />
    </Stack.Navigator>
  );
}