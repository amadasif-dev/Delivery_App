import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import React from 'react';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import BackButtonScreenComponent from '../../components/BackButtonComponents';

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

// const renderItems = ({item}) => {
//   return (
//     <View style={styles.card}>
//       <TouchableOpacity
//         style={styles.cardHeader}>
//         <Text style={styles.cardText}>{item.}</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };
const RetailerList = () => {
  return (
    <View style={styles.container}>
      <View
        style={{paddingTop: 15, flexDirection: 'row', paddingHorizontal: 24}}>
        <BackButtonScreenComponent />
        <AppIcons.icPBL height={50} withd={30} />
      </View>
      <View style={{paddingTop: 15}}>
        <FlatList
          data={data}
          renderItem={({item}) => (
            <TouchableOpacity style={styles.bodyContainer}>
              <Text style={[styles.cardText]}>{item.name}</Text>
              <Text
                style={[
                  styles.cardText,
                  {fontSize: 16, paddingHorizontal: 15, color: AppColors.gray},
                ]}>
                {item.address}
              </Text>
            </TouchableOpacity>
          )}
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
    backgroundColor: AppColors.primary,
  },

  cardText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '800',
  },
  bodyContainer: {
    backgroundColor: AppColors.white,
    marginHorizontal: 24,
    marginVertical: 8,
    borderRadius: 8,
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingRight: 24,
    shadowColor: AppColors.whiteTwo,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
