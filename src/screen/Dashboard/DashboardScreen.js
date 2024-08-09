import {View, Text, StyleSheet, ScrollView} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import AppIcons from '../../constants/AppIcons';
import CardComponent from '../../components/CardComponent';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';

const DashboardScreen = () => {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.containe}>
      <View style={{right: '20%', paddingTop: 15}}>
        <AppIcons.icPBL height={50} withd={30} />
      </View>
      <View style={styles.body}>
        <Text style={styles.textStyle}>EMP ID: 1223</Text>
        <Text style={[styles.textStyle, {marginLeft: 18}]}>TIME:00:00</Text>
      </View>
      {/* Retailer */}
      <CardComponent
        cardContainerStyle={styles.cardContainerStyle}
        icon={AppIcons.icRetailer}
        title={AppStrings.retailer}
        cardBodySubtitleStyle={styles.cardBody}
        total={AppStrings.totalStock}
        subTitle={AppStrings.retalierVisited}
        visited={AppStrings.retailerLedt}
        textStyle={styles.textStyle}
        count1={100}
        count2={75}
        count3={25}
        numStyle={styles.numStyle}
        text={'See Detalis'}
        onPress={() => navigation.navigate(AppRouts.retailerList)}
      />

      <View style={{marginTop: 24}}>
        <CardComponent
          cardContainerStyle={styles.cardContainerStyle}
          icon={AppIcons.icStock}
          title={AppStrings.stock}
          cardBodySubtitleStyle={styles.cardBody}
          total={AppStrings.totalStock}
          visited={'Left'}
          subTitle={'Delivered'}
          textStyle={styles.textStyle}
          count1={100}
          count2={75}
          count3={35}
          numStyle={styles.numStyle}
        />
      </View>
    </ScrollView>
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
  cardContainerStyle: {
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

  // verticalLine: {
  //   width: 1,
  //   backgroundColor: AppColors.black,
  //   marginHorizontal: 10,
  //   height: '100%',
  // },
  // horizontalLine: {
  //   height: 1,
  //   backgroundColor: AppColors.black,
  //   marginVertical: 5,
  //   marginRight: 24,
  //   marginLeft: 24,
  // },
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
    color: AppColors.black,
  },
});
