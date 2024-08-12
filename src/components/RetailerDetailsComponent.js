// import React from 'react';
// import {View, Text, FlatList, Image, StyleSheet} from 'react-native';
// import AppColors from '../theme/AppColors';

// const products = [
//   {
//     id: '1',
//     name: 'Wireless Bluetooth Headphones',
//     brand: 'SoundMagic',
//     price: 99.99,
//     currency: 'USD',
//     stock: 150,

//   },
//   {
//     id: '2',
//     name: 'Smart LED TV 55-inch',
//     brand: 'VisionTech',
//     price: 499.99,
//     currency: 'USD',
//     stock: 75,

//   },
//   {
//     id: '3',
//     name: 'Stainless Steel Water Bottle',
//     brand: 'HydroFlow',
//     price: 29.99,
//     currency: 'USD',
//     stock: 300,
//   },
//   // Add more products as needed...
// ];

// const ProductTable = () => {
//   const renderItem = ({item}) => (
//     <View style={styles.tableRow}>
//       <View style={styles.tableCell}>
//         <Text style={styles.tableText}>{item.name}</Text>
//       </View>
//       <View style={styles.tableCell}>
//         <Text style={styles.tableText}>{item.brand}</Text>
//       </View>
//       <View style={styles.tableCell}>
//         <Text style={styles.tableText}>
//           {item.currency} {item.price.toFixed(2)}
//         </Text>
//       </View>
//       <View style={styles.tableCell}>
//         <Text style={styles.tableText}>{item.stock}</Text>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.tableHeader}>
//         <View style={[styles.tableCell, styles.headerCell]}>
//           <Text style={styles.tableHeaderText}>Name</Text>
//         </View>
//         <View style={[styles.tableCell, styles.headerCell]}>
//           <Text style={styles.tableHeaderText}>Brand</Text>
//         </View>
//         <View style={[styles.tableCell, styles.headerCell]}>
//           <Text style={styles.tableHeaderText}>Price</Text>
//         </View>
//         <View style={[styles.tableCell, styles.headerCell]}>
//           <Text style={styles.tableHeaderText}>Stock</Text>
//         </View>
//       </View>
//       <FlatList
//         data={products}
//         renderItem={renderItem}
//         keyExtractor={item => item.id}
//         contentContainerStyle={styles.tableBody}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: AppColors.white,
//     borderRadius: 10,

//   },
//   tableHeader: {
//     flexDirection: 'row',
//     backgroundColor: AppColors.gray,
//     borderTopLeftRadius: 8,
//     borderTopRightRadius: 8,
//     marginBottom: 2,

//   },
//   tableBody: {
//     borderBottomLeftRadius: 8,
//     borderBottomRightRadius: 8,
//     overflow: 'hidden',
//   },
//   tableRow: {
//     flexDirection: 'row',
//     borderBottomWidth: 1,
//     borderBottomColor: AppColors.gray,
//   },
//   tableCell: {
//     flex: 1,
//     padding: 10,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRightWidth: 1,
//     borderRightColor: AppColors.gray,
//   },
//   headerCell: {
//     paddingVertical: 12,
//     borderRightWidth: 1,
//     borderRightColor: AppColors.black,
//   },
//   tableHeaderText: {
//     color: AppColors.black,
//     fontWeight: 'bold',
//     fontSize: 16,
//     textAlign: 'center',
//   },
//   tableText: {
//     fontSize: 20,
//     color: AppColors.black,
//     textAlign: 'center',
//   },
// });

// export default ProductTable;

import React from 'react';
import {View, Text, FlatList, Image, StyleSheet} from 'react-native';
import AppImages from '../constants/AppImages';

const products = [
  {
    id: '1',
    name: 'Pepsi Zero',
    price: 99.99,
    currency: 'PKR',
    stock: 150,
    rating: 4.5,
    reviews: 350,
    ltr: '1.5 ltr',
    images: AppImages.imagPepsiZero,
    manufacturer: 'pepsi Co.',
    releaseDate: '2024-01-15',
  },
  // More products...
];

const ProductList = () => {
  const renderItem = ({item}) => (
    <View style={styles.itemContainer}>
      <Image source={item?.images} style={styles.productImage} />
      <View style={styles.productDetails}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>
          {item.currency} {item.price}
        </Text>
        <Text style={styles.productStock}>Stock: {item.stock}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.listContainer}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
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
    color: '#888',
  },
});

export default ProductList;
