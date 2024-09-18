import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AppRouts from '../constants/AppRouts';
import SplashScreen from '../screen/SplashScreen';
import RetailerList from '../screen/retailer/RetailerList';
import RetailerDetails from '../screen/retailer/RetailerDetails';
import SalesOrderList from '../screen/retailer/SalesOrderList';
import AddUsers from '../screen/AddUsers/AddUsers';
import UserList from '../screen/AddUsers/UsersList';
import GoogleMapintegration from '../screen/googleMap/GoogleMapintegration';
import DashboardScreen from '../screen/Dashboard/DashboardScreen';
import LoginScreen from '../screen/authScreens/LoginScreen';
import {useSelector} from 'react-redux';
import ForgotScreen from '../screen/authScreens/forgotScreen';
import DrawerNavigation from './DrawerNavigation';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  const theme = useSelector(state => state.themeReducer);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={AppRouts.splash}>
      <Stack.Screen name={AppRouts.splash} component={SplashScreen} />
      <Stack.Screen name={AppRouts.login} component={LoginScreen} />
      <Stack.Screen
        name={AppRouts.dashboard}
        component={DrawerNavigation}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={AppRouts.retailerList}
        component={RetailerList}
        options={{
          headerShown: true,
          title: 'Retailer List',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerStyle: {
            backgroundColor: theme.backgroundColor,
          },
          headerTitleStyle: {
            color: theme.textColor,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
          headerTintColor: theme.textColor,
        }}
      />
      <Stack.Screen
        name={AppRouts.forgotScreen}
        component={ForgotScreen}
        options={{
          headerShown: false,
          title: 'Retailer Dtails',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerStyle: {
            backgroundColor: theme.backgroundColor,
          },
          headerTitleStyle: {
            color: theme.textColor,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
          headerTintColor: theme.textColor,
        }}
      />
      <Stack.Screen
        name={AppRouts.salesOrderList}
        component={SalesOrderList}
        options={{
          headerShown: true,
          title: 'Sales Order',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name={AppRouts.addUsersScreen}
        component={AddUsers}
        options={{
          headerShown: true,
          title: 'Add User',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name={'UserList'}
        component={UserList}
        options={{
          headerShown: true,
          title: 'User List',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name={'GoogleMap'}
        component={GoogleMapintegration}
        options={{
          headerShown: true,
          title: 'Google Map',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigation;
