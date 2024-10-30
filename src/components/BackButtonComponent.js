import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import AppColors from '../theme/AppColors';
import AppIcons from '../constants/AppIcons';

const BackButtonScreenComponent = props => {
  const {style} = props;
  const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <View style={[styles.circle, style && {...style}]}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
          }}>
          <AppIcons.icArrowLeft />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  circle: {
    borderRadius: 10,
    backgroundColor: AppColors.secondary,
    width: 25,
    height: 25,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default BackButtonScreenComponent;
