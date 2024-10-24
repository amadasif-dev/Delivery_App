import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, {useEffect} from 'react';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';
import GoogleMapComponent from '../googleMap/googleMapComponent';
import AppRouts from '../../constants/AppRouts';

const {width, height} = Dimensions.get('window');

const RetailerList = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector(state => state.themeReducer);
  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);
  useEffect(() => {
    dispatch(fetchListOfCustomerAsync());
  }, []);

  const handleRetailerDetails = items => {
    console.log('retailers items', items);
    try {
      navigation.navigate('TopTab', {
        screen: 'SaleOrderScreen',
        params: {
          screen: 'OpenInvoice',
          params: items,
        },
      });
    } catch (error) {
      console.log('error', error);
    }
  };

  const renderItems = ({item}) => {
    return (
      <TouchableOpacity
        style={[styles.bodyContainer]}
        onPress={() => handleRetailerDetails({item})}>
        <View style={{flexDirection: 'row'}}>
          <View style={{flex: 1}}>
            <Text style={[styles.cardText]}>
              {item.customer_name}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text
                style={[
                  styles.cardText,
                  {
                    fontSize: 16,
                    paddingHorizontal: 10,
                    color: AppColors.gray,
                    fontWeight: 'normal',
                  },
                ]}>
                Location: {item.address.street}
              </Text>
              <View style={{paddingRight: 15}}>
                <AppIcons.icArrowRight />
              </View>
            </View>
            <Text
              style={[
                styles.cardText,
                {
                  fontSize: 16,
                  paddingHorizontal: 10,
                  color: AppColors.gray,
                  fontWeight: 'normal',
                },
              ]}>
              Phone: {item.phone}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <Text style={[styles.RetailersStyle, {color: theme.textColor}]}>
        Retailers List{' '}
      </Text>
      <FlatList
        data={listOfCustomer}
        renderItem={renderItems}
        keyExtractor={item => item.customer_id.toString()}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.bodyContainer}>
            <Text style={styles.emptyText}>No Retailer List Found</Text>
          </View>
        }
      />

      <LoaderComponent
        isLoading={listOfCustomerLoading}
        color={AppColors.secondary}
        size={45}
      />
    </View>
  );
};

export default RetailerList;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 20,
  },

  cardText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '600',
    paddingHorizontal: 10,
    letterSpacing: 0.2,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    elevation: 1,
    marginTop: 10,
    height: 80,
    marginTop: 15,
  },
  RetailersStyle: {
    fontWeight: '600',
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
  },
  emptyText: {
    color: AppColors.black,
    fontSize: 15,
    fontWeight: '600',
    alignItems: 'center',
    // fontFamily: AppFonts.Bold,
  },
});
