import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import AppStrings from '../../constants/AppStrings';
import ChartComponent from '../../components/ChartComponent';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Import Ionicons
import {ButtonTypes} from '../../components/ButtonComponent';
import MapBoxComponent from '../../components/MapBoxComponent';
import {useDispatch, useSelector} from 'react-redux';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';

// const data = [
//   {
//     id: 1,
//     amount: 2000,
//     title: 'Total Customer',
//     icon: 'people-outline', // Ionicons icon name
//   },
//   {
//     id: 2,
//     amount: 3000,
//     title: 'Retailer Customer',
//     icon: 'cart-outline', // Ionicons icon name
//   },
//   {
//     id: 3,
//     amount: 5000,
//     title: 'Remaining Fix Stock',
//     icon: 'cube-outline', // Ionicons icon name
//   },
//   {
//     id: 4,
//     amount: 8000,
//     title: 'Remaining Var Stock',
//     icon: 'layers-outline', // Ionicons icon name
//   },
// ];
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
        <View style={styles.body}>
          <TouchableOpacity>
            <AppIcons.icProfile width={40} height={40} />
          </TouchableOpacity>
          <TouchableOpacity>
            <AppIcons.icNotification width={30} height={30} />
          </TouchableOpacity>
        </View>
        <Text style={styles.newTextStyle}>{AppStrings.overview}</Text>
        <View
          style={{
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 20,
            paddingRight: 10,
            paddingLeft: 5,
          }}>
          {listOfCustomer.map(item => {
            return (
              <View
                key={item.customer_id.toString()}
                style={{width: '50%', marginVertical: 5}}>
                <View style={styles.bodyContainer}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={[
                        styles.cardTextStyle,
                        {fontWeight: 'bold', fontSize: 22},
                      ]}>
                      {item.customer_name}
                    </Text>
                  </View>
                  <Text style={styles.cardTextStyle}>
                    Balance: {item.customer_balance}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
        <View style={{marginTop: 30}}>
          <ButtonTypes
            style={styles.btnStyle}
            text={'MAP'}
            btnLabelStyle={styles.btnText}
            icon={AppIcons.icMap}
            onPress={handleMap}
          />
        </View>
        <View style={{marginTop: 30}}>
          <ButtonTypes
            style={styles.btnStyle}
            text={AppStrings.statistics}
            btnLabelStyle={styles.btnText}
            icon={AppIcons.icState}
            // onPress={navigation.navigate('Map')}
          />
        </View>

        <View style={{paddingTop: 20}} />
        <View style={styles.chartBoxStyle}>
          <View
            style={[{flexDirection: 'row', justifyContent: 'space-between'}]}>
            <Text style={[styles.cardTextStyle, {color: AppColors.black}]}>
              {AppStrings.statistics}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  borderRadius: 5,
                  backgroundColor: AppColors.red,
                  width: 10,
                  height: 10,
                  marginRight: 10,
                }}
              />
              <Text style={styles.salesTextStyle}>Sales</Text>
              <View
                style={{
                  borderRadius: 5,
                  backgroundColor: AppColors.secondary,
                  width: 10,
                  height: 10,
                  marginRight: 10,
                }}
              />
              <Text style={styles.salesTextStyle}>Returns</Text>
            </View>
          </View>

          <View style={{paddingTop: 20}}>
            <ChartComponent />
          </View>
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
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 20,
  },
  newTextStyle: {
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
    marginHorizontal: 20,
  },
  bodyContainer: {
    backgroundColor: AppColors.secondary,
    borderRadius: 10,
    paddingHorizontal: 10,
    width: 180,
    height: 100,
    justifyContent: 'center',
    elevation: 5,
    left: 5,
  },

  cardTextStyle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: AppColors.white,
    paddingVertical: 5,
  },
  textStyleCard: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    backgroundColor: '#E53636',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderRadius: 5,
  },
  chartBoxStyle: {
    backgroundColor: AppColors.white,
    borderRadius: 5,
    paddingTop: 10,
    paddingLeft: 10,
    marginLeft: 5,
  },
  salesTextStyle: {
    marginRight: 20,
  },
  btnStyle: {
    width: 370,
    borderRadius: 10,
    backgroundColor: '#F6ECEC',
    elevation: 5,
    paddingHorizontal: 10,
  },

  btnText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '700',
    paddingHorizontal: 10,
  },
});
