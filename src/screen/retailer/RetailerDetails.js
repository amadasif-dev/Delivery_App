import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import AppIcons from '../../constants/AppIcons';
import AppColors from '../../theme/AppColors';
import AppImages from '../../constants/AppImages';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';

const data = [
  {
    id: '1',
    name: 'John Doe',
    address: '123 Main St, Cityville, ST 12345',
    contactNo: '555-1234',
    streetNo: '123',
  },
];

const salesOrder = [
  {
    orderId: 'SO12345',
    name: 'PEPSI ZERO',
    orderDate: '2024-08-09',
    totalQuantity: 100,
    totalAmount: 499.99,
    currency: 'PKR',
    images: AppImages.imagPepsiZero,
  },
  {
    orderId: 'SO123456',
    name: '7UP',
    orderDate: '2024-08-09',
    totalQuantity: 107,
    totalAmount: 499.99,
    currency: 'PKR',
    images: AppImages.img7UP,
  },
  {
    orderId: 'SO1234567',
    name: 'MIRINDA',
    orderDate: '2024-08-09',
    totalQuantity: 1052,
    totalAmount: 499.99,
    currency: 'PKR',
    images: AppImages.imgMirinda,
  },
  {
    orderId: 'SO12345678',
    name: 'MOUNTAIN DEW',
    orderDate: '2024-08-09',
    totalQuantity: 222,
    totalAmount: 499.99,
    currency: 'PKR',
    images: AppImages.imgDew,
  },
];

const RetailerDetails = () => {
  const navigation = useNavigation();

  const handleSalesOrder = () => {
    try {
      navigation.navigate(AppRouts.salesOrderList);
    } catch (error) {}
  };

  // order sales render function
  const renderSalesOrdersItem = ({item}) => (
    <TouchableOpacity style={styles.itemContainer} onPress={handleSalesOrder}>
      <View style={styles.row}>
        <AppIcons.icOrder width={25} height={25} />
        <Text style={styles.textStyle}>Order no: {item.orderId}</Text>
      </View>

      <View style={styles.row}>
        <AppIcons.icTotal width={24} height={24} />
        <Text style={[styles.textStyle, {color: AppColors.red}]}>
          Total Quantity: {item.totalQuantity}
        </Text>
      </View>

      <View style={styles.row}>
        <AppIcons.icPrice width={24} height={24} />
        <Text style={[styles.textStyle, {color: AppColors.purple}]}>
          Price: {item.totalAmount}
        </Text>
      </View>

      <View style={styles.row}>
        <AppIcons.icDate width={24} height={24} />
        <Text style={[styles.textStyle, {color: AppColors.red}]}>
          Date: {item.orderDate}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // retailer render function
  const renderItems = ({item}) => {
    return (
      <View style={styles.bodyContainer}>
        <Text style={[styles.cardText]}>
          {'  '}
          {item.id}
          <Text style={[styles.cardText]}>{item.name}</Text>
        </Text>
        <Text
          style={[
            styles.cardText,
            {fontSize: 16, paddingHorizontal: 15, color: AppColors.gray},
          ]}>
          {item.address}
        </Text>
        <Text
          style={[
            styles.cardText,
            {fontSize: 16, paddingHorizontal: 15, color: AppColors.gray},
          ]}>
          {item.contactNo}
        </Text>
        <Text
          style={[
            styles.cardText,
            {fontSize: 16, paddingHorizontal: 15, color: AppColors.gray},
          ]}>
          {item.streetNo}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={{paddingTop: 15}}>
        <FlatList
          data={data}
          renderItem={renderItems}
          keyExtractor={item => item.id.toString()}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <View
        style={{
          paddingHorizontal: 24,
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 10,
        }}>
        <Text style={[styles.cardText, {color: AppColors.black}]}>
          Sales Order
        </Text>
        <TouchableOpacity style={styles.btnAllListStyle}>
          <Text style={[styles.cardText]}>All List</Text>
        </TouchableOpacity>
      </View>
      <View style={{paddingTop: 15}}>
        <FlatList
          overScrollMode="never"
          data={salesOrder}
          renderItem={renderSalesOrdersItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
        />
      </View>
      <View style={styles.bottomContainer}>
        {/* Other content goes here */}

        <View style={styles.bottomView}>
          <Text style={styles.text}>Total Out Standarded</Text>
        </View>
      </View>
    </View>
  );
};

export default RetailerDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.whiteTwo,
  },
  bodyContainer: {
    // backgroundColor: AppColors.white,
    marginHorizontal: 24,
    marginVertical: 8,
    borderRadius: 5,
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingRight: 24,
    shadowColor: AppColors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    elevation: 2,
  },
  cardText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '800',
  },
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bottomView: {
    position: 'absolute',
    backgroundColor: AppColors.whiteTwo,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: AppColors.black,
    paddingHorizontal: 24,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: AppColors.black,
  },
  listContainer: {
    paddingBottom: '50%',
  },
  itemContainer: {
    marginBottom: 10,
    padding: 16,
    // backgroundColor: AppColors.whiteTwo,
    borderRadius: 5,
    shadowColor: AppColors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
    marginRight: 24,
    marginLeft: 24,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  textStyle: {
    fontSize: 15,
    paddingHorizontal: 10,
    color: AppColors.black,
  },
  btnAllListStyle: {
    backgroundColor: AppColors.white,
    paddingHorizontal: 8,
    borderRadius: 5,
    shadowColor: AppColors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
