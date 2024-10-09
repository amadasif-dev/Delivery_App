import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AppImages from '../../constants/AppImages';

const CustomMarker = () => {
  return (
    <View>
      <Image source={AppImages.imgShop} style={{width:50,height:30}} />
    </View>
  );
};

export default CustomMarker;

const styles = StyleSheet.create({});
