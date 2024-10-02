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
import {useNavigation, useRoute} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';
import AppStrings from '../../constants/AppStrings';
import {useSelector} from 'react-redux';

const RetailerDetails = props => {
  const route = useRoute();

  console.log('route', route);
  const items = props.route?.params?.items;
  console.log(items);

  const navigation = useNavigation();
  const theme = useSelector(state => state.themeReducer);

  const handleSalesOrder = () => {
    try {
      navigation.navigate(AppRouts.salesOrderList);
    } catch (error) {
      console.log(error);
    }
  };

  // order sales render function
  const renderSalesOrdersItem = ({item}) => (
    <TouchableOpacity
      style={[styles.itemContainer, {backgroundColor: theme.cardBoxColor}]}
      onPress={handleSalesOrder}>
      <View style={styles.row}>
        <View style={{right: 5}}>
          {theme.mode === 'light' ? (
            <AppIcons.icOrder width={30} height={30} />
          ) : (
            <AppIcons.icOrderWhite width={30} height={30} />
          )}
        </View>
        <Text style={[styles.textStyle, {right: 5, color: theme.textColor}]}>
          {AppStrings.orderNo} {item.orderId}
        </Text>
      </View>

      <View style={styles.row}>
        {theme.mode === 'light' ? (
          <AppIcons.icTotal width={24} height={24} />
        ) : (
          <AppIcons.icTotalWhite width={24} height={24} />
        )}
        <Text style={[styles.textStyle, {color: AppColors.red}]}>
          {AppStrings.totalQuantity}
          {item.totalQuantity}
        </Text>
      </View>

      <View style={styles.row}>
        {theme.mode === 'light' ? (
          <AppIcons.icPrice width={24} height={24} />
        ) : (
          <AppIcons.icPriceWhite width={24} height={24} />
        )}
        <Text style={[styles.textStyle, {color: theme.textColor}]}>
          {AppStrings.price} {item.totalAmount}
        </Text>
      </View>

      <View style={styles.row}>
        {theme.mode === 'light' ? (
          <AppIcons.icDate width={24} height={24} />
        ) : (
          <AppIcons.icDatewhite width={24} height={24} />
        )}
        <Text style={[styles.textStyle, {color: AppColors.red}]}>
          {AppStrings.date} {item.orderDate}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // retailer render function
  const renderItems = ({item}) => {
    return (
      <View
        style={[styles.bodyContainer, {backgroundColor: theme.cardBoxColor}]}>
        <Text style={[styles.cardText, {color: theme.textColor}]}>
          {item.id}
          <Text style={[styles.cardText, {color: theme.textColor}]}>
            {item.name}
          </Text>
        </Text>
        <Text style={[styles.cardText, {fontSize: 16, color: AppColors.black}]}>
          {item.address}
        </Text>
        <Text
          style={[
            styles.cardText,
            {fontSize: 16, paddingHorizontal: 15, color: AppColors.black},
          ]}>
          {item.contactNo}
        </Text>
        <Text
          style={[
            styles.cardText,
            {fontSize: 16, paddingHorizontal: 15, color: AppColors.black},
          ]}>
          {item.streetNo}
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View>{/* <Text>{items}</Text> */}</View>
      <View style={{paddingTop: 15}}>
        {/* <FlatList
          overScrollMode="never"
          // data={salesOrder}
          renderItem={renderSalesOrdersItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
        /> */}
      </View>
    </View>
  );
};

export default RetailerDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 24,
  },
  bodyContainer: {
    backgroundColor: AppColors.whiteTwo,
    marginVertical: 8,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: AppColors.whiteTwo,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 5},
    elevation: 3,
    borderColor: AppColors.gray,
    borderWidth: 2,
  },
  cardText: {
    color: AppColors.secondary,
    fontSize: 25,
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
    backgroundColor: AppColors.whiteTwo,
    borderRadius: 10,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 5},
    shadowColor: AppColors.whiteTwo,
    elevation: 3,
    borderColor: AppColors.gray,
    borderWidth: 2,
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
});
