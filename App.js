import React from 'react';
import { StatusBar } from 'react-native';

import Home from './src/Telas/Home';
import Antigos from './src/Telas/Antigos';
import Novos from './src/Telas/Novos';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#111827"
      />

      <Tab.Navigator
        screenOptions={{
          tabBarActiveBackgroundColor: '#dc2626',
          tabBarInactiveBackgroundColor: '#111827',
          tabBarActiveTintColor: '#ffffff',
          tabBarInactiveTintColor: '#d1d5db',
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: {
            fontSize: 16,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons name="home" size={20} color="white" />
            ),
          }}
        />

        <Tab.Screen
          name="Antigos"
          component={Antigos}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons name="directions-car" size={20} color="white" />
            ),
          }}
        />

        <Tab.Screen
          name="Novos"
          component={Novos}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons name="star" size={20} color="white" />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}