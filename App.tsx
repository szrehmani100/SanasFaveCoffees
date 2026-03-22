import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AddEditScreen from './src/screens/AddEditScreen';
import DetailScreen from './src/screens/DetailScreen';
import { CoffeeShop } from './src/types';

export type RootStackParamList = {
  Home: undefined;
  AddEdit: { shop?: CoffeeShop };
  Detail: { shop: CoffeeShop };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#4a3728' },
          headerTintColor: '#f5f0eb',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Sana's Fave Coffees" }}
        />
        <Stack.Screen
          name="AddEdit"
          component={AddEditScreen}
          options={({ route }) => ({
            title: route.params?.shop ? 'Edit Coffee Shop' : 'Add Coffee Shop',
          })}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
