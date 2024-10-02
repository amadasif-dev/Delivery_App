import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import RetailerDetails from '../screen/retailer/RetailerDetails';
import SalesOrderList from '../screen/retailer/SalesOrderList';
import AppColors from '../theme/AppColors';
import {TouchableOpacity} from 'react-native-gesture-handler';
import CustomTabBar from './CustomTopTabBar';
import AppRouts from '../constants/AppRouts';

const Tab = createMaterialTopTabNavigator();

const TopTabNavigation = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 25,
        }}>
        <Text style={[styles.cardText]}>Retailers Activity</Text>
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
        tabBar={props => <CustomTabBar {...props} />} // Use custom tab bar
        screenOptions={{
          headerShown: false, // Optional: hide the header if you don't need it
        }}>
        <Tab.Screen
          name={AppRouts.retailerDetails}
          component={RetailerDetails}
          options={{
            title: 'Sale Orders',
          }}
        />
        <Tab.Screen
          name="SalesOrderList"
          component={SalesOrderList}
          options={{
            title: 'Open Invoices',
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
    padding: 20,
  },
  cardText: {
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
  },
});

export default TopTabNavigation;
