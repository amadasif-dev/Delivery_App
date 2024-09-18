import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import AppStrings from '../../constants/AppStrings';
import ChartComponent from '../../components/ChartComponent';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Import Ionicons

const data = [
  {
    id: 1,
    amount: 2000,
    title: 'Total Customer',
    icon: 'people-outline', // Ionicons icon name
  },
  {
    id: 2,
    amount: 3000,
    title: 'Retailer Customer',
    icon: 'cart-outline', // Ionicons icon name
  },
  {
    id: 3,
    amount: 5000,
    title: 'Remaining Fix Stock',
    icon: 'cube-outline', // Ionicons icon name
  },
  {
    id: 4,
    amount: 8000,
    title: 'Remaining Var Stock',
    icon: 'layers-outline', // Ionicons icon name
  },
];
const DashboardScreen = () => {
  const navigation = useNavigation();

  const renderItems = ({item}) => {
    return (
      <View style={{margin: 5}}>
        <View style={styles.bodyContainer}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}>
            <Ionicons name={item.icon} size={30} />
            <Text style={[styles.cardTextStyle, {fontWeight: 'normal'}]}>
              {item.title}
            </Text>
          </View>
          <Text style={styles.cardTextStyle}>{item.amount}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.body}>
          <TouchableOpacity
          // onPress={() => navigation.navigate(AppRoutes.profile)}
          >
            <AppIcons.icProfile width={40} height={40} />
          </TouchableOpacity>

          <TouchableOpacity>
            <AppIcons.icNotification width={30} height={30} />
          </TouchableOpacity>
        </View>

        <Text style={styles.newTextStyle}>{AppStrings.overview}</Text>

        <View style={{marginTop: 20}}>
          <FlatList data={data} renderItem={renderItems} numColumns={2} />
        </View>
        <View style={{paddingTop: 20}} />
        <View style={styles.chartBoxStyle}>
          <View
            style={[{flexDirection: 'row', justifyContent: 'space-between'}]}>
            <Text style={[styles.cardTextStyle, {color: AppColors.black}]}>
              {AppStrings.statistics}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  borderRadius: 5,
                  backgroundColor: AppColors.red,
                  width: 10,
                  height: 10,
                  marginRight: 10,
                }}
              />
              <Text style={styles.salesTextStyle}>Sales</Text>
              <View
                style={{
                  borderRadius: 5,
                  backgroundColor: '#E99393',
                  width: 10,
                  height: 10,
                  marginRight: 10,
                }}
              />
              <Text style={styles.salesTextStyle}>Returns</Text>
            </View>
          </View>
          <View style={{paddingTop: 20}}>
            <ChartComponent />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 20,
  },
  newTextStyle: {
    fontWeight: 'normal',
    color: AppColors.black,
    fontSize: 25,
    letterSpacing: 0.5,
    marginHorizontal: 20,
  },
  bodyContainer: {
    backgroundColor: '#E99393',
    borderRadius: 10,
    paddingHorizontal: 10,
    width: 190,
    height: 100,
    justifyContent: 'center',
    elevation: 5,
  },

  cardTextStyle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: AppColors.white,
    paddingHorizontal: 5,
  },
  textStyleCard: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    backgroundColor: '#E53636',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderRadius: 5,
  },
  chartBoxStyle: {
    backgroundColor: AppColors.white,
    borderRadius: 5,
    paddingTop: 10,
    paddingLeft: 10,
    marginLeft: 5,
  },
  salesTextStyle: {
    marginRight: 20,
  },
});
