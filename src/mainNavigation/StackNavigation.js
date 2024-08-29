import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import AppRouts from '../constants/AppRouts';
import DrawerNavigation from './DrawerNavigation';
import SplashScreen from '../screen/SplashScreen';
import LoginScreen from '../screen/LoginScreen';
import RetailerList from '../screen/retailer/RetailerList';
import RetailerDetails from '../screen/retailer/RetailerDetails';
import BackButtonScreenComponent from '../components/BackButtonComponents';
import SalesOrderList from '../screen/retailer/SalesOrderList';
import AddUsers from '../screen/AddUsers/AddUsers';
import UserList from '../screen/AddUsers/UsersList';
import AppColors from '../theme/AppColors';
import GoogleMapintegration from '../screen/googleMap/GoogleMapintegration';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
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
        options={{
          
          title: 'Dashboard',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
            color: AppColors.black,
          },
          headerStyle: {
            backgroundColor: AppColors.white,
          },
          headerBackVisible: false,
          headerTitleAlign: 'center',
        }}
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
          headerBackVisible: true,
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name={AppRouts.retailerDetails}
        component={RetailerDetails}
        options={{
          headerShown: true,
          title: 'Retailer Dtails',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
          },
          headerBackVisible: true,
          headerTitleAlign: 'center',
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
