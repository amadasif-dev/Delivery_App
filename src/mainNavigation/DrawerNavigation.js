import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import AppRouts from '../constants/AppRouts';
import DashboardScreen from '../screen/Dashboard/DashboardScreen';
import Settings from '../screen/Dashboard/Settings';
import Logout from '../screen/Dashboard/Logout';
import CustomDrawer from './CustomDrawer';
import AppColors from '../theme/AppColors';
import AppIcons from '../constants/AppIcons';
import {useSelector} from 'react-redux';
const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  const theme = useSelector(state => state.themeReducer);
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
        drawerStyle: {
          backgroundColor: theme.backgroundColor,
          width: 300,
        },
        drawerLabelStyle: {
          color: theme.textColor,
        },
        drawerActiveTintColor: AppColors.black,
        drawerInactiveTintColor: AppColors.black,
        // drawerActiveBackgroundColor: AppColors.white,
      }}>
      <Drawer.Screen
        name={AppRouts.dashboardScreen}
        component={DashboardScreen}
        options={({route}) => ({
          title: 'Dashboard',
          headerTitleStyle: {
            fontWeight: 'bold',
            color:theme.textColor
          },
          headerStyle: {
            backgroundColor: theme.backgroundColor,
          },
          headerTintColor: theme.textColor,
          drawerIcon: ({focused, color, size}) =>
            focused ? (
              <AppIcons.icDashboard
                style={{color: color}}
                width={40}
                height={40}
              />
            ) : (
              <AppIcons.icDashboardUnactive
                style={{color: AppColors.black}}
                width={40}
                height={40}
              />
            ),
        })}
      />

      <Drawer.Screen
        name={AppRouts.setting}
        component={Settings}
        options={({route}) => ({
          title: 'Setting',
          headerStyle: {
            backgroundColor: theme.backgroundColor,
          },
          headerTitleStyle: {
            color: theme.textColor,
          },
          headerTintColor: theme.textColor,

          drawerIcon: ({focused, color, size}) =>
            focused ? (
              <AppIcons.icSetting
                style={{color: color}}
                width={40}
                height={40}
              />
            ) : (
              <AppIcons.icSettingUnactive
                style={{color: AppColors.black}}
                width={40}
                height={40}
              />
            ),
        })}
      />
      <Drawer.Screen
        name={AppRouts.logout}
        component={Logout}
        options={({route}) => ({
          title: 'Logout',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerIcon: ({focused, color, size}) =>
            focused ? (
              <AppIcons.icDashboard
                style={{color: color}}
                width={40}
                height={40}
              />
            ) : (
              <AppIcons.icDashboardUnactive
                style={{color: AppColors.black}}
                width={40}
                height={40}
              />
            ),
        })}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
