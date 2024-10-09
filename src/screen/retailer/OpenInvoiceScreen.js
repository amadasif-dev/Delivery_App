import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect} from 'react';
import AppColors from '../../theme/AppColors';
import {useNavigation, useRoute} from '@react-navigation/native';
import {AppFonts} from '../../constants/fontsFamily';
import {useDispatch, useSelector} from 'react-redux';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';

const OpenInvoiceScreen = () => {
  const route = useRoute();
  console.log('Open Invoice route', route.params);
  // const items = route.params?.items || {};
  // console.log('Open Invoice items:', items);

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector(state => state.themeReducer);
  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);
  useEffect(() => {
    dispatch(fetchListOfCustomerAsync());
  }, [dispatch]);

  // const handleRetailerDetails = items => {
  //   console.log('items', items);
  //   try {
  //     navigation.navigate('TopTab', {
  //       screen: 'SaleOrderScreen',
  //       params: items,
  //     });
  //   } catch (error) {
  //     console.log('error', error);
  //   }
  // };

  const renderItems = ({item}) => {
    return <View></View>;
  };
  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View style={{bottom: 30}}>
        <FlatList
          data={listOfCustomer}
          renderItem={renderItems}
          keyExtractor={item => item.customer_id.toString()}
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.bodyContainer}>
              <Text style={styles.emptyText}>No Open Invoices Found</Text>
            </View>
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

export default OpenInvoiceScreen;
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
    alignItems: 'center',
    fontWeight: 'bold',
    color: AppColors.gray,
  },
  textStyle: {
    color: AppColors.black,
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: AppFonts.Bold,
  },
});
