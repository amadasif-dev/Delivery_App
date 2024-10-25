import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AppColors from '../theme/AppColors';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import AppIcons from '../constants/AppIcons';
import {useSelector} from 'react-redux';

const CustomDrawer = props => {
  const theme = useSelector(state => state.themeReducer);

  return (
    <View style={[styles.container]}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.contentContainerStyle}>
        <View style={[styles.backgroundStyle]}>
          <AppIcons.custProfile width={60} height={60} />
          <View style={{paddingHorizontal: 10, marginTop: 5}}>
            <Text style={[styles.textStyle]}>Test</Text>
            <Text style={{color: 'gray'}}>test@test.com</Text>
          </View>
        </View>
        <View
          style={[
            styles.drawerItemListStyle,
            {backgroundColor: theme.cardBoxColor},
          ]}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  contentContainerStyle: {},
  backgroundStyle: {
    backgroundColor: AppColors.whiteTwo,
    borderRadius: 10,
    paddingVertical: 15,
    elevation: 3,
    borderColor: AppColors.black,
    marginRight: 10,
    marginTop: 10,
    flexDirection: 'row',
  },
  imgProfileStyle: {
    marginHorizontal: 25,
  },
  textStyle: {
    fontSize: 18,
    color: AppColors.black,
  },
  drawerItemListStyle: {
    backgroundColor: AppColors.white,
    borderRadius: 10,
    marginTop: 15,
  },
});
