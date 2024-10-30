import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import AppColors from '../../theme/AppColors';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {AppFonts} from '../../constants/fontsFamily';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SaleOrderscreen = () => {
  const route = useRoute();
  const items = route.params?.items?.item || {};

  const navigation = useNavigation();
  const theme = useSelector(state => state.themeReducer);

  const handleNavigation = async items => {
    try {
      navigation.navigate('InvoiceScreen', {items});
    } catch (error) {
      console.log('error', error);
    }
  };
  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      {items.sale_order && items.sale_order.length > 0 ? (
        items.sale_order.map(x => {
          return (
            <View style={styles.bodyContainer}>
              <TouchableOpacity
                onPress={() => handleNavigation(items)}
                key={x.customer_id}>
                <View key={x.customer_id} />
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={[styles.textStyle]}>{x.customer.name}</Text>
                  <Text style={[styles.textStyle, {fontWeight: 'normal'}]}>
                    Total Amount
                  </Text>
                </View>
                <Text
                  style={[
                    styles.textStyle,
                    {color: AppColors.gray, fontWeight: 'normal'},
                  ]}>
                  Invoice No: {x.order_id}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text
                    style={[
                      styles.textStyle,
                      {color: AppColors.gray, fontWeight: 'normal'},
                    ]}>
                    Date: {x.order_date}
                  </Text>
                  <Text
                    style={[
                      styles.textStyle,
                      {color: AppColors.gray, marginRight: 5},
                    ]}>
                    PKR: {x.total_amount}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        })
      ) : (
        <View style={[styles.bodyContainer, {marginTop: 40}]}>
          <Text style={[styles.textStyle, {color: AppColors.black}]}>
            No orders found.
          </Text>
        </View>
      )}
    </View>
  );
};

export default SaleOrderscreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 20,
  },

  textStyle: {
    color: AppColors.black,
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: AppFonts.Bold,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
});
