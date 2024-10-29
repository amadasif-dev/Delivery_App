import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {useSelector} from 'react-redux';
import AppRouts from '../constants/AppRouts';
import CustomDrawer from './CustomDrawer';
import AppIcons from '../constants/AppIcons';
import AppColors from '../theme/AppColors';
import Settings from '../screen/Dashboard/Settings';
import Logout from '../screen/Dashboard/Logout';
import BottomNavigation from './BottomNavigation';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  const theme = useSelector(state => state.themeReducer);

  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        headerTitleAlign: 'center',
        drawerStyle: {backgroundColor: theme.backgroundColor, width: 300},
        drawerLabelStyle: {color: theme.textColor},
        drawerActiveTintColor: AppColors.black,
        drawerInactiveTintColor: AppColors.black,
      }}>
      <Drawer.Screen
        name={'Tab'}
        component={BottomNavigation}
        options={({route}) => ({
          headerShown: false,
          title: 'Dashboard',
          headerTitleStyle: {
            fontWeight: 'bold',
            color: theme.textColor,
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
        options={{
          title: 'Setting',
          headerStyle: {backgroundColor: theme.backgroundColor},
          headerTitleStyle: {color: theme.textColor},
          headerTintColor: theme.textColor,
          drawerIcon: ({focused}) =>
            focused ? (
              <AppIcons.icSetting
                width={40}
                height={40}
                color={theme.textColor}
              />
            ) : (
              <AppIcons.icSettingUnactive
                width={40}
                height={40}
                color={AppColors.black}
              />
            ),
        }}
      />
      <Drawer.Screen
      
        name={AppRouts.logout}
        component={Logout}
        options={{
          title: 'Logout',
          headerTitleStyle: {fontWeight: 'bold'},
          drawerIcon: ({focused}) =>
            focused ? (
              <AppIcons.icLogout
                width={40}
                height={40}
                color={theme.textColor}
              />
            ) : (
              <AppIcons.icLogoutUnactive
                width={40}
                height={40}
                color={AppColors.black}
              />
            ),
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
