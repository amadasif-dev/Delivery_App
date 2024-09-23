import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import React, {useEffect} from 'react';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';
import {useDispatch, useSelector} from 'react-redux';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';

const RetailerList = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector(state => state.themeReducer);
  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);
  useEffect(() => {
    dispatch(fetchListOfCustomerAsync());
  }, [dispatch]);

  const handleRetailerDetails = items => {
    try {
      navigation.navigate(AppRouts.retailerDetails, {items});
      console.log('id', items);
    } catch (error) {
      console.log('error', error);
    }
  };

  const renderItems = ({item}) => {
    return (
      <TouchableOpacity
        style={[styles.bodyContainer, {}]}
        onPress={() => handleRetailerDetails(item)}>
        <View style={{flexDirection: 'row'}}>
          <View>
            <AppIcons.icProfile width={60} height={60} />
          </View>
          <View style={{flex: 1}}>
            <Text style={[styles.cardText, {color: theme.textColor}]}>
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
                  {fontSize: 16, paddingHorizontal: 10, color: AppColors.gray},
                ]}>
                Location: {item.address.street}
              </Text>
              <AppIcons.icArrowRight />
            </View>
            <Text
              style={[
                styles.cardText,
                {fontSize: 16, paddingHorizontal: 10, color: AppColors.gray},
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
      <View style={{paddingTop: 15}}>
        <View>
          <Text style={styles.RetailersStyle}>Retailers List </Text>
        </View>
        <FlatList
          data={listOfCustomer}
          renderItem={renderItems}
          keyExtractor={item => item.customer_id.toString()}
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No Retailer List Found</Text>
          }
        />
      </View>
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
    fontWeight: '800',
    paddingHorizontal: 10,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightPink,
    borderRadius: 10,
    marginTop: 15,
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: AppColors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  RetailersStyle: {
    fontWeight: 'bold',
    color: AppColors.secondary,
    fontSize: 25,
    letterSpacing: 0.5,
  },
  emptyText: {
    fontSize: 20,
    marginTop: 20,
    alignItems: 'center',
    fontWeight: 'bold',
    color: AppColors.gray,
  },
});
