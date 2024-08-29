import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import AppRouts from '../constants/AppRouts';
import DashboardScreen from '../screen/Dashboard/DashboardScreen';
import Settings from '../screen/Dashboard/Settings';
import Logout from '../screen/Dashboard/Logout';
import RetailerList from '../screen/retailer/RetailerList';
const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}>
      <Drawer.Screen
        name={AppRouts.dashboardScreen}
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
      <Drawer.Screen name={AppRouts.setting} component={Settings} />
      <Drawer.Screen name={AppRouts.logout} component={Logout} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
