import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
} from 'react-native';
import React, {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import AppStrings from '../../constants/AppStrings';
import ChartComponent from '../../components/ChartComponent';
import {ButtonTypes} from '../../components/ButtonComponent';
import MapBoxComponent from '../../components/MapBoxComponent';
import {useDispatch, useSelector} from 'react-redux';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';

// Get screen dimensions
const {width, height} = Dimensions.get('window');

const DashboardScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector(state => state.themeReducer);
  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);

  useEffect(() => {
    dispatch(fetchListOfCustomerAsync());
  }, [dispatch]);

  const handleMap = () => {
    try {
      navigation.navigate('Map');
    } catch (error) {}
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} overScrollMode="never">
        <View style={styles.header}>
          <TouchableOpacity>
            <AppIcons.icProfile width={40} height={40} />
          </TouchableOpacity>
          <TouchableOpacity>
            <AppIcons.icNotification width={30} height={30} />
          </TouchableOpacity>
        </View>
        <Text style={styles.newTextStyle}>{AppStrings.overview}</Text>
        <View style={styles.cardContainer}>
          {listOfCustomer.map(item => {
            return (
              <View key={item.customer_id.toString()} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.customerName}>{item.customer_name}</Text>
                  <Text style={styles.customerBalance}>
                    Balance: {item.customer_balance}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
        <View style={styles.buttonContainer}>
          <ButtonTypes
            style={styles.btnStyle}
            text={'MAP'}
            btnLabelStyle={styles.btnText}
            icon={AppIcons.icMap}
            onPress={handleMap}
          />
          <View
            style={{
              flex: 1,
              backgroundColor: AppColors.gray,
              marginTop: 16,
            }}>
            {/* <MapBoxComponent style={styles.mapStyle} /> */}
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <ButtonTypes
            style={styles.btnStyle}
            text={AppStrings.statistics}
            btnLabelStyle={styles.btnText}
            icon={AppIcons.icState}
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
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: width * 0.065,
    letterSpacing: 0.5,
    marginTop: 15,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  card: {
    width: '48%',
    backgroundColor: AppColors.secondary,
    borderRadius: 10,
    padding: 10,
    height: height * 0.1,
    marginBottom: height * 0.02,
  },
  cardContent: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  customerName: {
    fontWeight: 'bold',
    fontSize: width * 0.05,
    color: AppColors.white,
  },
  customerBalance: {
    fontSize: width * 0.04,
    color: AppColors.white,
  },
  buttonContainer: {
    marginTop: height * 0.03,
  },
  btnStyle: {
    width: '100%',
    borderRadius: 10,
    backgroundColor: '#F6ECEC',
    elevation: 5,
    paddingVertical: height * 0.02,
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
  mapStyle: {
    width: '100%',
    height: height * 0.3,
    borderRadius: 10,
    elevation: 5,
  },
});
