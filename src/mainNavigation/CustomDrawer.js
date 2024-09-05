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
        <View
          style={[
            styles.backgroundStyle,
            {backgroundColor: theme.cardBoxColor},
          ]}>
          <AppIcons.icProfile width={60} height={60} />
          <View style={{paddingHorizontal: 10, marginTop: 5}}>
            <Text style={[styles.textStyle, {color: theme.textColor}]}>
              Amad asif
            </Text>
            <Text style={{color: AppColors.black}}>test@test.com</Text>
          </View>
        </View>
        <View
          style={{
            backgroundColor: theme.cardBoxColor,
            borderWidth: 0.5,
            margin: 15,
            borderRadius: 10,
            paddingVertical: 0.5,
          }}
        />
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
    paddingHorizontal: 15,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.5,
    shadowColor: AppColors.white,
    elevation: 3,
    borderColor: AppColors.black,
    borderWidth: 1,
    marginRight: 10,
    marginTop: 10,
    flexDirection: 'row',
    left: 5,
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
  },
});
