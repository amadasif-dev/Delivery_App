import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import {TouchableOpacity} from 'react-native-gesture-handler';
import AppIcons from '../../constants/AppIcons';

const DashboardScreen = () => {
  return (
    <View style={styles.containe}>
      <View style={styles.body}>
        <Text style={styles.textStyle}>EMP ID: 1223</Text>
        <Text style={[styles.textStyle, {marginLeft: 18}]}>TIME:00:00</Text>
      </View>
      {/* Retailer */}
      <TouchableOpacity style={styles.cardContainer}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <View style={{paddingHorizontal: 20}}>
            <AppIcons.icRetailer />
          </View>
          <Text
            style={{fontSize: 20, fontWeight: '800', color: AppColors.black}}>
            {AppStrings.retailer}
          </Text>
        </View>
        <View>

        </View>

        <View style={styles.horizontalLine} />
        <View style={styles.cardBody}>
          <Text style={[styles.textStyle, {left: 15}]}>
            {AppStrings.totalStock}
          </Text>
          <View style={styles.verticalLine} />
          <Text style={styles.textStyle}>{AppStrings.retailerLedt}</Text>
          <View style={styles.verticalLine} />
          <Text style={[styles.textStyle, {right: 15}]}>
            {AppStrings.retalierVisited}
          </Text>
        </View>
        <View style={styles.horizontalLine} />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
          }}>
          <Text style={[styles.numStyle, {left: 19, color: AppColors.black}]}>
            100
          </Text>
          <View style={[styles.verticalLine, {right: 11}]} />
          <Text style={[styles.numStyle, {right: 5, color: AppColors.black}]}>
            75
          </Text>
          <View style={[styles.verticalLine, {right: 18}]} />
          <Text style={[styles.numStyle, {right: 17, color: AppColors.black}]}>
            35
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  containe: {
    flex: 1,
    backgroundColor: AppColors.primary,
  },
  body: {
    backgroundColor: AppColors.backgroundColor,
    borderRadius: 10,
    margin: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    shadowColor: AppColors.cardColor,
    shadowOffset: {width: 5, height: 5},
    shadowOpacity: 5,
    shadowRadius: 3,
    elevation: 0.5,
  },
  textStyle: {
    paddingHorizontal: 15,
    fontSize: 15,
    fontWeight: '700',
    color: AppColors.black,
    // textDecorationLine: 'underline',
  },
  cardContainer: {
    backgroundColor: AppColors.backgroundColor,
    borderRadius: 10,
    marginRight: 24,
    marginLeft: 24,
    shadowColor: AppColors.white, // Shadow color
    shadowOffset: {width: 1, height: 2}, // Shadow offset
    shadowOpacity: 2, // Shadow opacity
    shadowRadius: 3.84, // Shadow radius
    elevation: 4, // Android shadow
    paddingBottom: 10,
  },

  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  verticalLine: {
    width: 1,
    backgroundColor: AppColors.black,
    marginHorizontal: 10,
    height: '100%',
  },
  horizontalLine: {
    height: 1,
    backgroundColor: AppColors.black,
    marginVertical: 5,
    marginRight: 24,
    marginLeft: 24,
  },
  centeredTextContainer: {
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 15,
    flexDirection: 'row',
    paddingRight: 14,
  },
  numStyle: {
    fontSize: 25,
    marginRight: 20,
  },
});
