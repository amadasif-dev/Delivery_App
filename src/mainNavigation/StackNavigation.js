import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../screen/SplashScreen';
import LoginScreen from '../screen/LoginScreen';
import AppRouts from '../constants/AppRouts';

const Stack = createNativeStackNavigator();
const StackNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={AppRouts.Splash} component={SplashScreen} />
      <Stack.Screen name={AppRouts.login} component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
