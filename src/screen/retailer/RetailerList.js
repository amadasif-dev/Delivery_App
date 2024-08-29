import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../../constants/AppRouts';
import {toGammaSpace} from 'react-native-reanimated/lib/typescript/Colors';

const data = [
  {
    id: '1',
    name: 'John Doe',
    address: '123 Main St, Cityville, ST 12345',
  },
  {
    id: '2',
    name: 'Jane Smith',
    address: '456 Elm St, Townsville, ST 67890',
  },
  {
    id: '3',
    name: 'Alice Johnson',
    address: '789 Oak St, Villageville, ST 11223',
  },
  {
    id: '4',
    name: 'Bob Brown',
    address: '101 Maple St, Hamletville, ST 44556',
  },
  {
    id: '5',
    name: 'Eve Davis',
    address: '202 Pine St, Boroughville, ST 77889',
  },
];

const RetailerList = () => {
  const navigation = useNavigation();

  const handleRetailerDetails = () => {
    try {
      navigation.navigate(AppRouts.retailerDetails);
    } catch (error) {}
  };

  const renderItems = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.bodyContainer}
        onPress={handleRetailerDetails}>
        <View style={{flexDirection: 'row'}}>
          <View>
            <AppIcons.icProfile width={40} height={40} />
          </View>
          <View style={{flex: 1}}>
            <Text style={[styles.cardText]}>{item.name}</Text>
            <Text
              style={[
                styles.cardText,
                {fontSize: 16, paddingHorizontal: 10, color: AppColors.gray},
              ]}>
              {item.address}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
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
    </View>
  );
};

export default RetailerList;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 24,
  },

  cardText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '800',
    paddingHorizontal: 10,
  },
  bodyContainer: {
    backgroundColor: AppColors.whiteTwo,
    marginVertical: 8,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 15,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.5,
    elevation: 3,
    borderColor: AppColors.gray,
    borderWidth: 2,
  },
});
