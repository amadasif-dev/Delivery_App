import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import OpenInvoiceScreen from '../screen/retailer/OpenInvoiceScreen';
import AppColors from '../theme/AppColors';
import {TouchableOpacity} from 'react-native-gesture-handler';
import CustomTabBar from './CustomTopTabBar';
import SaleOrderScreen from '../screen/retailer/SaleOrderScreen';
import {useSelector} from 'react-redux';

const Tab = createMaterialTopTabNavigator();

const TopTabNavigation = () => {
  const theme = useSelector(state => state.themeReducer);
  return (
    <View style={[styles.container,{backgroundColor: theme.backgroundColor}]}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 20,
          marginRight: 20,
          marginLeft: 20,
        }}>
        <Text style={[styles.cardText,{color: theme.textColor}]}>Retailers Activity</Text>
        <TouchableOpacity>
          <Text
            style={[
              styles.cardText,
              {color: AppColors.gray, fontWeight: '500', fontSize: 15},
            ]}>
            See History
          </Text>
        </TouchableOpacity>
      </View>

      <Tab.Navigator
        initialRouteName="RetailersDetailsTab"
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          swipeEnabled: true,
          tabBarActiveTintColor: AppColors.secondary,
          tabBarInactiveTintColor: AppColors.gray,
          tabBarPressColor: 'transparent',
          tabBarStyle: {elevation: 0, shadowOpacity: 0},
        }}>
        <Tab.Screen
          name="SaleOrderScreen"
          component={SaleOrderScreen}
          options={{
            title: 'Sale Orders',
          }}
          listeners={{
            tabPress: e => {
              e.preventDefault();
            },
          }}
        />
        <Tab.Screen
          name="OpenInvoice"
          component={OpenInvoiceScreen}
          options={{
            title: 'Open Invoices',
          }}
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
  cardText: {
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
  },
});

export default TopTabNavigation;
