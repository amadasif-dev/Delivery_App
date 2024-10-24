import {
  FlatList,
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

const InvoiceScreen = () => {
  const theme = useSelector(state => state.themeReducer);
  const route = useRoute();
  const items = route.params?.items || [];
  const [totalAmount, setTotalAmount] = useState();
  const [count, setCount] = useState(1);

  const handleAddItem = (id, unit_price, order_items) => {
    console.log(
      'Selected Item:',
      id,
      'Price:',
      unit_price,
      'Order Items:',
      order_items,
    );

    order_items.map(item => {
      if (item.item_id === id) {
        console.log('object', item);
        const newCount = count + 1;
        setCount(newCount);
        setTotalAmount(newCount * unit_price);
        console.log('Total Price:', newCount * unit_price);
      }
    });
  };

  const handleMinusItem = (id, unit_price) => {
    if (count > 1) {
      const newCount = count - 1;
      setCount(newCount);
      setTotalAmount(newCount * unit_price);
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
        style={{marginBottom: 20}}>
        <Text style={[styles.textStyle, {color: theme.textColor}]}>
          {AppStrings.invoiceDetails}
        </Text>
        <View style={styles.bodyContainer}>
          <FlatList
            data={items.sale_order}
            ListEmptyComponent={'invoice '}
            renderItem={({item}) => {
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
                      <Text
                        style={[styles.subTitleTextStyle, {marginRight: 8}]}>
                        Due Date
                      </Text>
                    </View>
                    <View style={styles.dateCenter}>
                      <Text style={styles.normalTextStyle}>2024-09-13</Text>
                      <Text style={styles.normalTextStyle}>
                        {item.order_date}
                      </Text>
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
                        <View style={[styles.dateCenter, {marginTop: 10}]}>
                          <Text style={styles.subTitleTextStyle}>
                            {x.product_name}
                          </Text>
                          <Text style={styles.subTitleTextStyle}>
                            $ {count === 1 ? x.unit_price : totalAmount}
                          </Text>
                        </View>
                        <View style={[styles.dateCenter]}>
                          <Text style={styles.normalTextStyle}>Quantity</Text>
                          <TouchableOpacity
                            style={{marginLeft: 48}}
                            onPress={() =>
                              handleAddItem(
                                x.item_id,
                                x.unit_price,
                                item.order_items,
                              )
                            }>
                            <AppIcons.icPlus />
                          </TouchableOpacity>
                          <Text style={{color: AppColors.black, fontSize: 15}}>
                            {count}
                          </Text>
                          <TouchableOpacity
                            style={{marginRight: 48}}
                            onPress={() =>
                              handleMinusItem(x.item_id, x.unit_price)
                            }>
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
                    <TouchableOpacity onPress={() => {}}>
                      <AppIcons.icPlus />
                    </TouchableOpacity>
                    <Text
                      style={[
                        styles.subTitleTextStyle,
                        {paddingHorizontal: 10},
                      ]}>
                      Add more Items
                    </Text>
                  </View>
                  <View style={{marginTop: 7}}>
                    <Text style={styles.normalTextStyle}>Total Summary</Text>
                    <View style={styles.dateCenter}>
                      <Text style={{color: AppColors.gray, fontSize: 15}}>
                        subtotal
                      </Text>
                      <Text style={[styles.subTitleTextStyle]}>
                        ${item?.subtotal}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.dateCenter}>
                    <Text style={styles.normalTextStyle}>Inclusive Tex</Text>
                    <Text style={[styles.subTitleTextStyle]}>{item.tax}%</Text>
                  </View>
                  <View style={styles.hrLineStyle} />
                  <View style={[styles.dateCenter, {marginTop: 26}]}>
                    <Text style={[styles.subTitleTextStyle, {fontSize: 20}]}>
                      Total{' '}
                    </Text>
                    <Text style={[styles.subTitleTextStyle, {fontSize: 20}]}>
                      $ {item.total_amount}
                    </Text>
                  </View>
                </View>
              );
            }}
          />
        </View>
        <View style={{marginTop: 20}}>
          <ButtonTypes
            style={styles.btnStyle}
            text={AppStrings.confirmBtn}
            btnLabelStyle={styles.btnText}
            // onPress={handleSubmit}
          />
        </View>
      </ScrollView>
    </View>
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
    fontSize: 25,
    fontFamily: AppFonts.Bold,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 5,
    marginTop: 20,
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
