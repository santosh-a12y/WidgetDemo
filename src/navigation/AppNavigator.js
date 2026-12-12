import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../screens/DashboardScreen';
import PlayerDetailScreen from '../screens/PlayerDetailScreen';
import Demo from '../screens/Demo';
import TeamsPlaceholderScreen from '../screens/TeamsPlaceholderScreen';
import { COLORS } from '../utils/constants';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{ 
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="DemoScreen" 
          component={Demo} 
          // options={({ route }) => ({ title: `${route.params.sheetName} Players` })}
        />
        <Stack.Screen 
          name="PlayerDetail" 
          component={PlayerDetailScreen} 
          options={({ route }) => ({ 
            title: route.params.sheetName.includes('Players') ? 
              route.params.sheetName 
            : `${route.params.sheetName} Players` 
          })}
        />
        <Stack.Screen 
          name="TeamsPlaceholder" 
          component={TeamsPlaceholderScreen} 
          options={{ title: 'Franchise Teams' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
