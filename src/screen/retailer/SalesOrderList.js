import {FlatList, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';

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
const SalesOrderList = () => {
  const renderItem = ({item}) => (
    <View style={styles.itemContainer}>
      <Image source={item.images} style={styles.productImage} />
      <View style={styles.productDetails}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>
          {item.currency} {item.totalAmount}
        </Text>
        <Text style={styles.productStock}>Stock: {item.totalQuantity}</Text>
      </View>
    </View>
  );

  return (
    <View>
      <FlatList
        data={salesOrder}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

export default SalesOrderList;

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    padding: 16,
    // backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  productDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  productStock: {
    fontSize: 12,
    color: AppColors.red,
  },
});
