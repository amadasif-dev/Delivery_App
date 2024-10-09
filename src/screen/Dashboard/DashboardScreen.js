import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import React, {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import AppStrings from '../../constants/AppStrings';
import ChartComponent from '../../components/ChartComponent';
import {ButtonTypes} from '../../components/ButtonComponent';
import {useDispatch, useSelector} from 'react-redux';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import GoogleMapComponent from '../googleMap/googleMapComponent';

const {width, height} = Dimensions.get('window');

const DashboardScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector(state => state.themeReducer);
  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);

  useEffect(() => {
    dispatch(fetchListOfCustomerAsync());
  }, []);

  const handleMap = () => {
    try {
      navigation.navigate('Map');
    } catch (error) {}
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
        style={{marginTop: 20}}>
        <View style={styles.header}>
          <TouchableOpacity>
            <AppIcons.custProfile width={50} height={50} />
          </TouchableOpacity>
          <TouchableOpacity>
            <AppIcons.icNotification width={30} height={30} />
          </TouchableOpacity>
        </View>
        <Text style={styles.newTextStyle}>{AppStrings.overview}</Text>
        <View style={styles.cardContainer}>
          <View style={styles.card}>
            <View style={{flexDirection: 'row'}}>
              <AppIcons.icTC width={20} height={20} />
              <Text style={styles.customerName}>Total Customers</Text>
            </View>
            <Text style={styles.customerCountStyle}>
              {listOfCustomer.length}
            </Text>
          </View>
          <View style={styles.card}>
            <View style={{flexDirection: 'row'}}>
              <AppIcons.icRC width={20} height={20} />
              <Text style={styles.customerName}>Total Retailers</Text>
            </View>
            <Text style={styles.customerCountStyle}>
              {listOfCustomer.length}
            </Text>
          </View>
          <View style={styles.card}>
            <View style={{flexDirection: 'row'}}>
              <AppIcons.icRFS width={20} height={20} />
              <Text style={[styles.customerName]}>Rem. Fix Stock</Text>
            </View>
            <Text style={styles.customerCountStyle}>0 </Text>
          </View>
          <View style={styles.card}>
            <View style={{flexDirection: 'row'}}>
              <AppIcons.icRVS width={20} height={20} />
              <Text style={[styles.customerName]}>Rem. Var Stock</Text>
            </View>
            <Text style={styles.customerCountStyle}>0 </Text>
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <ButtonTypes
            style={styles.btnStyle}
            text={'MAP'}
            btnLabelStyle={styles.btnText}
            icon={AppIcons.icMap}
            onPress={handleMap}
            // subtext={'View'}
          />
          <View style={{paddingTop: 16}}>
            <GoogleMapComponent mapStyle={styles.mapStyle} />
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <ButtonTypes
            style={styles.btnStyle}
            text={AppStrings.statistics}
            btnLabelStyle={styles.btnText}
            icon={AppIcons.icState}
            // subtext={'View'}
          />
        </View>
        <View style={styles.chartLegend}>
          <Text
            style={{color: AppColors.black, fontSize: 15, fontWeight: '400'}}>
            {AppStrings.statistics}
          </Text>
          <View style={styles.legendItem}>
            <View style={styles.legendSales} />
            <Text style={styles.salesTextStyle}>Sales</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={styles.legendReturns} />
            <Text style={styles.salesTextStyle}>Returns</Text>
          </View>
        </View>
        <View style={styles.chartContainer}>
          <ChartComponent />
        </View>
      </ScrollView>
      <LoaderComponent
        isLoading={listOfCustomerLoading}
        color={AppColors.secondary}
        size={45}
      />
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    paddingHorizontal: width * 0.05,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  newTextStyle: {
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
    marginTop: 15,
    fontWeight: '600',
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  card: {
    width: 158,
    backgroundColor: AppColors.secondary,
    borderRadius: 10,
    padding: 15,
    height: 100,
    marginBottom: height * 0.01,
    elevation: 5,
  },
  cardContent: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  customerName: {
    fontSize: width * 0.04,
    color: AppColors.white,
    paddingHorizontal: 6,
  },
  customerCountStyle: {
    fontSize: width * 0.065,
    marginTop: 15,
    color: AppColors.white,
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: height * 0.02,
  },
  btnStyle: {
    width: '100%',
    borderRadius: 10,
    backgroundColor: AppColors.lightBlue,
    elevation: 5,
    // paddingVertical: height * 0.02,
    paddingHorizontal: 10,
  },
  btnText: {
    color: AppColors.black,
    fontSize: width * 0.05,
    fontWeight: '700',
  },
  chartBoxStyle: {
    marginTop: height * 0.04,
    backgroundColor: AppColors.white,
    borderRadius: 5,
    padding: 10,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  chartLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  legendSales: {
    backgroundColor: AppColors.red,
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  legendReturns: {
    backgroundColor: AppColors.secondary,
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  salesTextStyle: {
    fontSize: width * 0.04,
    color: AppColors.black,
  },
  chartContainer: {
    marginTop: 20,
  },
  // mapStyleContainer: {
  //   ...StyleSheet.absoluteFillObject,
  //   alignItems: 'center',
  //   flex: 1,
  // },
  mapStyle: {
    width: '100%',
    height: height * 0.3,
    borderRadius: 10,
    elevation: 5,
    borderRadius: 10,
  },
});
