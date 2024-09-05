import {View, Text, StyleSheet, ScrollView, Image} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import AppIcons from '../../constants/AppIcons';
import CardComponent from '../../components/CardComponent';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';
import {TouchableOpacity} from 'react-native-gesture-handler';
import MapView, {Marker} from 'react-native-maps';
import {useSelector} from 'react-redux';
import {FadeInLeft} from 'react-native-reanimated';

const DashboardScreen = () => {
  const navigation = useNavigation();
  const theme = useSelector(state => state.themeReducer);
  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.backgroundColor}]}
      contentContainerStyle={{flexGrow: 1}}>
      <View style={[styles.body, {backgroundColor: theme.cardBoxColor}]}>
        <Text style={[styles.textStyle, {color: theme.textColor}]}>
          EMP ID: 1223
        </Text>
        <Text
          style={[styles.textStyle, {marginLeft: 18, color: theme.textColor}]}>
          TIME: 00:00
        </Text>
      </View>

      {/* <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate(AppRouts.addUsersScreen)}>
            <AppIcons.icAddUsers width={30} height={30} />
          </TouchableOpacity>
          <TouchableOpacity>
            <AppIcons.icAddItems width={30} height={30} />
          </TouchableOpacity>
        </View> */}
      <View style={{marginTop: 10}} />
      <CardComponent
        cardContainerStyle={styles.cardContainerStyle}
        // icon={AppIcons.icRetailer}
        title={AppStrings.retailer}
        cardBodySubtitleStyle={styles.cardBody}
        total={AppStrings.totalStock}
        subTitle={AppStrings.retalierVisited}
        visited={AppStrings.retailerLedt}
        count1={100}
        count2={75}
        count3={25}
        numStyle={styles.numStyle}
        // text={'See Details'}
        // textStyle={[styles.seeDetailTextStyle]}
        verticalLineStyle={[styles.verticalLine]}
        onPress={() => navigation.navigate(AppRouts.retailerList)}
      />

      <CardComponent
        cardContainerStyle={styles.cardContainerStyle}
        // icon={AppIcons.icStock}
        title={AppStrings.stock}
        cardBodySubtitleStyle={styles.cardBody}
        total={AppStrings.totalStock}
        visited={'Left'}
        subTitle={'Delivered'}
        count1={100}
        count2={75}
        count3={25}
        numStyle={styles.numStyle}
        // text={'See Stocks'}
        // textStyle={[styles.textStyle]}
      />
      <TouchableOpacity onPress={() => navigation.navigate('GoogleMap')}>
        <Text style={[styles.mapLabel, {color: theme.textColor}]}>MAP</Text>
      </TouchableOpacity>
      <View style={styles.mapContainer}>
        {/* <MapView
          style={styles.map}
          initialRegion={{
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}>
          <Marker
            coordinate={{
              latitude: 37.78825,
              longitude: -122.4324,
            }}
            title="My Marker"
            description="This is a description of the marker"
          />
        </MapView> */}
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.whiteTwo,
    padding: 24,
  },
  body: {
    backgroundColor: AppColors.white,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    shadowColor: AppColors.whiteTwo,
    shadowOpacity: 0.1,
    shadowRadius: 0.5,
    shadowOffset: {width: 0, height: 1},
    elevation: 2,
    borderColor: AppColors.gray,
    borderWidth: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  textStyle: {
    paddingHorizontal: 15,
    fontSize: 15,
    fontWeight: '700',
    color: AppColors.black,
  },
  cardContainerStyle: {
    backgroundColor: AppColors.white,
    borderRadius: 10,
    shadowColor: AppColors.whiteTwo,
    shadowOpacity: 1,
    shadowRadius: 0.5,
    shadowOffset: {width: 0, height: 5},
    elevation: 5,
    paddingBottom: 10,
    borderColor: AppColors.gray,
    borderWidth: 1,
  },
  // seeDetailTextStyle:{
  //   paddingHorizontal:20
  // },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  verticalLine: {
    width: 1,
    backgroundColor: AppColors.black,
    height: '100%',
  },
  numStyle: {
    fontSize: 20,
    marginRight: 20,
    color: AppColors.black,
  },
  mapLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  mapContainer: {
    height: 300,
    marginBottom: 20,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
