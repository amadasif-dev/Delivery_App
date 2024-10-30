import {
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {useRoute} from '@react-navigation/native';
import {AppFonts} from '../../constants/fontsFamily';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import AppIcons from '../../constants/AppIcons';
import {ButtonTypes} from '../../components/ButtonComponent';
import {useSelector} from 'react-redux';
import CustomModal from '../../components/ModalComponent';
import BottomDrawer from '../../components/BottomDrawerModal';
import BackButtonScreenComponent from '../../components/BackButtonComponent';

const InvoiceScreen = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDrawerModalVisible, setIsDrawerModalVisible] = useState(false);

  const theme = useSelector(state => state.themeReducer);
  const route = useRoute();
  const items = route.params?.items || [];
  // const selectItems = route.params?.orderItem || [];
  // console.log('params: ', orderItem);
  const [totalAmount, setTotalAmount] = useState(0);
  const [count, setCount] = useState(1);

  const handleAddItem = item => {
    console.log(
      'Selected Item:',
      item.item_id,
      'Price:',
      item.unit_price,
      'Quantity: ',
      item.quantity,
    );

    setCount((item.quantity = item.quantity + 1));
    setTotalAmount(item.quantity * item.unit_price);
  };

  const handleMinusItem = item => {
    if (item.quantity > 1) {
      const newQuantity = item.quantity - 1;
      setCount(newQuantity);

      item.quantity = newQuantity;
      setTotalAmount(prevTotalAmount => prevTotalAmount - item.unit_price);

      console.log(
        'Quantity:',
        newQuantity,
        'Total Price:',
        newQuantity * item.unit_price,
      );
    } else {
      console.log('Quantity cannot be less than 1');
    }
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  const drawerShowModal = () => {
    setIsDrawerModalVisible(true);
  };

  const drawerCloseModal = () => {
    setIsDrawerModalVisible(false);
  };
  const renderItems = ({item}) => {
    return (
      <View>
        <Text style={styles.nameTextStyle}>{item.customer.name}</Text>
        <Text style={{color: AppColors.gray, fontSize: 15}}>
          Invoice No: {item.order_id}
        </Text>
        <View style={styles.hrLineStyle} />
        <View style={{marginTop: 12}}>
          <View style={styles.dateCenter}>
            <Text style={styles.subTitleTextStyle}>Invoice Date</Text>
            <Text style={[styles.subTitleTextStyle, {marginRight: 8}]}>
              Due Date
            </Text>
          </View>
          <View style={styles.dateCenter}>
            <Text style={styles.normalTextStyle}>2024-09-13</Text>
            <Text style={styles.normalTextStyle}>{item.order_date}</Text>
          </View>
        </View>
        <View style={{marginTop: 18}}>
          <Text style={[styles.subTitleTextStyle, {fontSize: 20}]}>
            Items Details
          </Text>
        </View>

        {item.order_items.map(x => {
          return (
            <View sty={{margin: 30}}>
              <View key={x.item_id} />
              <View style={[styles.dateCenter, {marginTop: 10}]}>
                <Text style={styles.subTitleTextStyle}>{x.product_name}</Text>
                <Text style={styles.subTitleTextStyle}>
                  $ {x.quantity * x.unit_price}
                </Text>
              </View>
              <View style={[styles.dateCenter, {marginTop: 10}]}>
                <Text style={styles.normalTextStyle}>Quantity</Text>
                <TouchableOpacity
                  style={{marginLeft: 48}}
                  onPress={() => handleAddItem(x)}>
                  <AppIcons.icPlus />
                </TouchableOpacity>
                <Text style={{color: AppColors.black, fontSize: 15}}>
                  {x.quantity}
                </Text>
                <TouchableOpacity
                  style={{marginRight: 48}}
                  onPress={() => handleMinusItem(x)}>
                  <AppIcons.icMinus />
                </TouchableOpacity>
              </View>
              <View style={styles.hrLineStyle} />
            </View>
          );
        })}
        <View
          style={[
            styles.dateCenter,
            {justifyContent: 'flex-start', marginTop: 10},
          ]}>
          <TouchableOpacity onPress={drawerShowModal}>
            <AppIcons.icPlus />
          </TouchableOpacity>
          <Text style={[styles.subTitleTextStyle, {paddingHorizontal: 10}]}>
            Add more Items
          </Text>
        </View>
        <View style={{marginTop: 7}}>
          <Text style={styles.normalTextStyle}>Total Summary</Text>
          <View style={styles.dateCenter}>
            <Text style={{color: AppColors.gray, fontSize: 15}}>subtotal</Text>
            <Text style={[styles.subTitleTextStyle]}>${item?.subtotal}</Text>
          </View>
        </View>
        <View style={styles.dateCenter}>
          <Text style={styles.normalTextStyle}>Inclusive Tex</Text>
          <Text style={[styles.subTitleTextStyle]}>{item.tax}%</Text>
        </View>
        <View style={styles.hrLineStyle} />
        <View style={[styles.dateCenter, {marginTop: 26}]}>
          <Text style={[styles.subTitleTextStyle, {fontSize: 20}]}>Total </Text>
          <Text style={[styles.subTitleTextStyle, {fontSize: 20}]}>
            $ {item.total_amount + totalAmount}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      overScrollMode="never"
      style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <BackButtonScreenComponent />
        <Text style={[styles.textStyle, {color: theme.textColor}]}>
          {AppStrings.invoiceDetails}
        </Text>
      </View>
      <View style={styles.bodyContainer}>
        <FlatList
          data={items.sale_order}
          ListEmptyComponent={'invoice '}
          renderItem={renderItems}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          keyExtractor={item => item.customer_id}
        />
      </View>
      <View style={{marginTop: 20}}>
        <ButtonTypes
          style={styles.btnStyle}
          text={AppStrings.confirmBtn}
          btnLabelStyle={styles.btnText}
          onPress={showModal}
        />
      </View>
      <CustomModal isVisible={isModalVisible} onClose={closeModal} />
      <BottomDrawer
        isVisible={isDrawerModalVisible}
        onClose={drawerCloseModal}
      />
    </ScrollView>
  );
};

export default InvoiceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 20,
  },
  textStyle: {
    color: AppColors.secondary,
    fontSize: 20,
    fontFamily: AppFonts.Bold,
    fontWeight: '900',
    letterSpacing: 0.5,
    paddingHorizontal: 10,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 3,
    marginTop: 20,
    overflow: 'hidden',
  },
  nameTextStyle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: AppColors.black,
  },
  hrLineStyle: {
    width: 360,
    backgroundColor: AppColors.gray,
    height: 1,
    marginTop: 14,
  },
  subTitleTextStyle: {
    fontFamily: AppFonts.Regular,
    fontSize: 15,
    color: AppColors.black,
    fontWeight: '600',
  },
  dateCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  normalTextStyle: {
    color: AppColors.gray,
    fontSize: 15,
  },
  btnStyle: {
    width: '100%',
    borderRadius: 10,
    backgroundColor: AppColors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  btnText: {
    color: AppColors.white,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
});
