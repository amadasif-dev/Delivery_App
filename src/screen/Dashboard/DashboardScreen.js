import {View, Text, StyleSheet, ScrollView} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import AppIcons from '../../constants/AppIcons';
import CardComponent from '../../components/CardComponent';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';
import {TouchableOpacity} from 'react-native-gesture-handler';

const DashboardScreen = () => {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.containe}>
      <View style={styles.body}>
        <Text style={styles.textStyle}>EMP ID: 1223</Text>
        <Text style={[styles.textStyle, {marginLeft: 18}]}>TIME:00:00</Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          paddingRight: 24,
        }}>
        <TouchableOpacity
          style={{marginRight: 10}}
          onPress={() => navigation.navigate(AppRouts.addUsersScreen)}>
          <AppIcons.icAddUsers width={30} height={30} />
        </TouchableOpacity>
        <TouchableOpacity style={{marginRight: 10}}>
          <AppIcons.icAddItems width={30} height={30} />
        </TouchableOpacity>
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
        textStyle={[styles.textStyle, {color: AppColors.black}]}
        count1={100}
        count2={75}
        count3={25}
        numStyle={styles.numStyle}
        text={'See Detalis'}
        verticalLineStyle={[styles.verticalLine]}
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
          textStyle={[styles.textStyle, {color: AppColors.black}]}
          count1={100}
          count2={75}
          count3={25}
          numStyle={styles.numStyle}
          text={'See Stocks'}
        />
      </View>
      <View>
        {/* <MapView
          initialRegion={{
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        /> */}
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  containe: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  body: {
    backgroundColor: '#225e6e',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    shadowColor: AppColors.black,
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 5,
    margin: 24,
  },
  textStyle: {
    paddingHorizontal: 15,
    fontSize: 15,
    fontWeight: '700',
    color: AppColors.white,
  },
  cardContainerStyle: {
    backgroundColor: AppColors.w,
    borderRadius: 5,
    marginRight: 24,
    marginLeft: 24,
    shadowColor: AppColors.black,
    shadowOpacity: 0.1,
    // shadowRadius: 1,
    shadowOffset: {width: 0, height: 5},
    elevation: 3,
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
    color: AppColors.black,
  },
});
