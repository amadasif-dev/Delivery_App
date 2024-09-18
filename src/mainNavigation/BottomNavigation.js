import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import AppRouts from '../constants/AppRouts';
import AppIcons from '../constants/AppIcons';
import DashboardScreen from '../screen/Dashboard/DashboardScreen';
import { useSelector } from 'react-redux';

const BottomTab = createBottomTabNavigator();

const BottomNavigation = () => {
  const theme = useSelector(state => state.themeReducer);
  return (
    <BottomTab.Navigator>
      <BottomTab.Screen
        name={AppRouts.dashboard}
        component={DashboardScreen}
        options={{
          headerShown: false,
          title: 'Dashboard',
          headerTitleStyle: {fontWeight: 'bold', color: theme.textColor},
          headerStyle: {backgroundColor: theme.backgroundColor},
          headerTintColor: theme.textColor,
          drawerIcon: ({focused}) =>
            focused ? (
              <AppIcons.icDashboard
                width={40}
                height={40}
                color={theme.textColor}
              />
            ) : (
              <AppIcons.icDashboardUnactive
                width={40}
                height={40}
                color={AppColors.black}
              />
            ),
        }}
      />
    </BottomTab.Navigator>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({});
