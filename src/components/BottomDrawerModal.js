import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';
import Modal from 'react-native-modal';
import AppColors from '../theme/AppColors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppIcons from '../constants/AppIcons';
import {useNavigation} from '@react-navigation/native';

const BottomDrawer = ({isVisible, onClose, children, country}) => {
  const navigation = useNavigation();
  const [isData, setIsData] = useState(null);

  useEffect(() => {
    customerData();
  }, []);

  const customerData = async () => {
    try {
      const cachedData = await AsyncStorage.getItem('customerData');
      if (cachedData) {
        const parsedData = JSON.parse(cachedData);
        setIsData(parsedData);
        console.log('customerData:', parsedData);
      } else {
        console.log('No cached customer data available.');
      }
    } catch (error) {
      console.error('Failed to load customer data:', error);
    }
  };
  const handleSelectItems = orderitems => {
    console.log('Order Items:', orderitems);
  };

  const renderItems = ({item}) => (
    <View style={{}}>
      {item.sale_order.map((order, index) => (
        <View key={order.item_id}>
          {order.order_items.map((orderItem, subIndex) => (
            <TouchableOpacity
              onPress={() => handleSelectItems(orderItem)}
              key={subIndex}
              style={styles.productContainerStyle}>
              <Text style={styles.cardText}>
                Product: {orderItem.product_name}
              </Text>
              <Text style={[styles.cardText, {color: AppColors.gray}]}>
                Quantity: {orderItem.quantity}
              </Text>
              <Text style={[styles.cardText, {color: AppColors.gray}]}>
                Unit Price: {orderItem.unit_price}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
      style={styles.modal}>
      <View style={styles.drawerContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.drawerText}>Add More Items</Text>
          <TouchableOpacity style={{left: 80}} onPress={onClose}>
            <AppIcons.icCancel height={30} width={30} style={styles.icon} />
          </TouchableOpacity>
        </View>

        {children}
        <View style={{marginBottom: '15%'}}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={isData?.customers}
            keyExtractor={item => item.id}
            renderItem={renderItems}
            ListEmptyComponent={
              <Text style={styles.noDataText}>No more items are Available</Text>
            }
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  drawerContainer: {
    backgroundColor: AppColors.secondary,
    padding: 20,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    height: '50%',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  icon: {
    marginRight: 10,
  },
  drawerText: {
    fontSize: 18,
    color: AppColors.white,
    fontWeight: 'bold',
  },
  noDataText: {
    textAlign: 'center',
    color: AppColors.white,
    fontSize: 16,
  },
  productContainerStyle: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
  cardText: {
    color: AppColors.black,
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default BottomDrawer;
