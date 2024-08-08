import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import AppRouts from '../constants/AppRouts';
import DrawerNavigation from './DrawerNavigation';
import SplashScreen from '../screen/SplashScreen';
import LoginScreen from '../screen/LoginScreen';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={AppRouts.splash} component={SplashScreen} />
      <Stack.Screen name={AppRouts.login} component={LoginScreen} />
      <Stack.Screen name={AppRouts.dashboard} component={DrawerNavigation} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
