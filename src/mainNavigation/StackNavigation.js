import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AppRouts from '../constants/AppRouts';
import SplashScreen from '../screen/SplashScreen';
import LoginScreen from '../screen/authScreens/LoginScreen';

import DrawerNavigation from './DrawerNavigation';
import TopTabNavigation from './TopTabNavigation';
import ForgotScreen from '../screen/authScreens/forgotScreen';
import MapScreen from '../screen/MapScreen';
import InvoiceScreen from '../screen/retailer/InvoiceScreen';
import OpenInvoiceList from '../screen/retailer/OpenInvoiceList';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName={AppRouts.splash}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={AppRouts.splash} component={SplashScreen} />
      <Stack.Screen name={AppRouts.login} component={LoginScreen} />
      <Stack.Screen name={AppRouts.forgotScreen} component={ForgotScreen} />
      <Stack.Screen name={'Map'} component={MapScreen} />
      <Stack.Screen name="InvoiceScreen" component={InvoiceScreen} />
      <Stack.Screen name={'TopTab'} component={TopTabNavigation} />
      <Stack.Screen name={AppRouts.dashboard} component={DrawerNavigation} />
      <Stack.Screen name={'OpenInvoiceList'} component={OpenInvoiceList} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
