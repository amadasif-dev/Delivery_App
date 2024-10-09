import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';

const OrderScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.body}>
        <Text style={styles.titleStyle}>Order List</Text>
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
    </View>
  );
};

export default OrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 20,
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleStyle: {
    fontSize: 20,
    color: AppColors.secondary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 5,
  },
});
