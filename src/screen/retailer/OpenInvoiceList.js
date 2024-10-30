import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {useRoute} from '@react-navigation/native';
import {AppFonts} from '../../constants/fontsFamily';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import {useSelector} from 'react-redux';
import BackButtonScreenComponent from '../../components/BackButtonComponent';

const OpenInvoiceList = () => {
  const theme = useSelector(state => state.themeReducer);
  const route = useRoute();
  console.log('route: ', route);
  const items = route.params?.items || [];
  console.log('object: ', items);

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
                <Text style={styles.subTitleTextStyle}>$ {x.unit_price}</Text>
              </View>
              <View style={[styles.dateCenter, {marginTop: 10}]}>
                <Text style={styles.normalTextStyle}>Quantity</Text>

                <Text style={{color: AppColors.black, fontSize: 15}}>
                  {x.quantity}
                </Text>
              </View>
              <View style={styles.hrLineStyle} />
            </View>
          );
        })}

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
            $ {item.total_amount}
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
          {'Open Invoice'}
        </Text>
      </View>
      <View style={styles.bodyContainer}>
        <FlatList
          data={items.open_invoices}
          ListEmptyComponent={'invoice '}
          renderItem={renderItems}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          keyExtractor={item => item.customer_id}
        />
      </View>
    </ScrollView>
  );
};

export default OpenInvoiceList;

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
