import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import AppRouts from '../constants/AppRouts';
import AppIcons from '../constants/AppIcons';
import DashboardScreen from '../screen/Dashboard/DashboardScreen';
import {useSelector} from 'react-redux';
import RetailerList from '../screen/retailer/RetailerList';
import AppColors from '../theme/AppColors';
import OrderScreen from '../screen/orderScreen/OrderScreen';
import ProfileScreen from '../screen/profile/ProfileScreen';

const BottomTab = createBottomTabNavigator();

const BottomNavigation = () => {
  const theme = useSelector(state => state.themeReducer);
  return (
    <BottomTab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: AppColors.secondary,
          height: 80,
          justifyContent: 'center',
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
        },
        tabBarShowLabel: false,
      }}>
      <BottomTab.Screen
        name={AppRouts.dashboard}
        component={DashboardScreen}
        options={{
          headerShown: false,
          title: 'Dashboard',
          headerTitleStyle: {fontWeight: 'bold', color: AppColors.white},
          headerTintColor: theme.textColor,
          tabBarIcon: ({focused}) =>
            focused ? (
              <AppIcons.icDashboard
                width={30}
                height={32}
                color={theme.textColor}
              />
            ) : (
              <AppIcons.icDashboardUnactive
                width={30}
                height={32}
                color={AppColors.black}
              />
            ),
        }}
      />
      <BottomTab.Screen
        name={AppRouts.retailerList}
        component={RetailerList}
        options={{
          headerShown: false,
          title: 'Order',
          headerTitleStyle: {fontWeight: 'bold', color: AppColors.white},
          headerTintColor: theme.textColor,
          tabBarIcon: ({focused}) =>
            focused ? (
              <AppIcons.icRetailerWhite width={30} height={32} />
            ) : (
              <AppIcons.icRetailer width={30} height={32} />
            ),
        }}
      />
      <BottomTab.Screen
        name={AppRouts.orderScreen}
        component={OrderScreen}
        options={{
          headerShown: false,
          title: 'Order',
          headerTitleStyle: {fontWeight: 'bold', color: AppColors.white},
          headerTintColor: theme.textColor,
          tabBarIcon: ({focused}) =>
            focused ? (
              <AppIcons.icOrderWhite width={30} height={32} />
            ) : (
              <AppIcons.icOrder width={30} height={32} />
            ),
        }}
      />
      <BottomTab.Screen
        name={AppRouts.profileScreen}
        component={ProfileScreen}
        options={{
          headerShown: false,
          title: 'Order',
          headerTitleStyle: {fontWeight: 'bold', color: AppColors.white},
          headerTintColor: theme.textColor,
          tabBarIcon: ({focused}) =>
            focused ? (
              <AppIcons.icProfile width={30} height={32} />
            ) : (
              <AppIcons.icProfileDeActive width={30} height={32} />
            ),
        }}
      />
    </BottomTab.Navigator>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({});
