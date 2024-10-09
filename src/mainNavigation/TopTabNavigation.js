import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import OpenInvoiceScreen from '../screen/retailer/OpenInvoiceScreen';
import AppColors from '../theme/AppColors';
import {TouchableOpacity} from 'react-native-gesture-handler';
import CustomTabBar from './CustomTopTabBar';
import SaleOrderScreen from '../screen/retailer/SaleOrderScreen';

const Tab = createMaterialTopTabNavigator();

const TopTabNavigation = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 20,
          marginRight: 20,
          marginLeft: 20,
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
        initialRouteName="RetailersDetailsTab"
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          swipeEnabled: true,
        }}
        screenListeners={({navigation, route}) => ({
          tabPress: e => {
            if (route.name === 'OpenInvoice') {
              navigation.navigate('OpenInvoice');
              e.preventDefault();
            }
          },
        })}>
        <Tab.Screen
          name="SaleOrderScreen"
          component={SaleOrderScreen}
          options={{
            title: 'Sale Orders',
          }}
        />
        <Tab.Screen
          name="OpenInvoice"
          component={OpenInvoiceScreen}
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
  },
  cardText: {
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
  },
});

export default TopTabNavigation;
