import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import OpenInvoiceScreen from '../screen/retailer/OpenInvoiceScreen';
import AppColors from '../theme/AppColors';
import CustomTabBar from './CustomTopTabBar';
import SaleOrderScreen from '../screen/retailer/SaleOrderScreen';
import {useSelector} from 'react-redux';
import BackButtonScreenComponent from '../components/BackButtonComponent';

const Tab = createMaterialTopTabNavigator();

const TopTabNavigation = () => {
  const theme = useSelector(state => state.themeReducer);

  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View style={styles.headerContainer}>
        <BackButtonScreenComponent />

        <Text style={[styles.cardText, {color: theme.textColor}]}>
          Retailers Activity
        </Text>
      </View>

      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          swipeEnabled: false,
          tabBarActiveTintColor: AppColors.secondary,
          tabBarInactiveTintColor: AppColors.gray,
          tabBarPressColor: 'transparent',
          tabBarStyle: {
            backgroundColor: AppColors.secondary, // Background color for the tab bar
            elevation: 0,
            shadowOpacity: 0,
          },
        }}>
        <Tab.Screen
          name="SaleOrderScreen"
          component={SaleOrderScreen}
          options={{title: 'Sale Orders'}}
          listeners={{
            tabPress: e => {
              e.preventDefault();
            },
          }}
        />
        <Tab.Screen
          name="OpenInvoice"
          component={OpenInvoiceScreen}
          options={{title: 'Open Invoices'}}
          listeners={{
            tabPress: e => {
              e.preventDefault();
            },
          }}
        />
      </Tab.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  cardText: {
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: 20,
    letterSpacing: 0.5,
    paddingHorizontal: 10,
  },
});

export default TopTabNavigation;
