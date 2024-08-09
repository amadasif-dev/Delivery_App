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
          <View
            style={{
              paddingHorizontal: 12,
              top: 12,
            }}>
            <AppIcons.icArrowLeft />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  circle: {
    borderRadius: 100,
    borderWidth: 0.2,
    backgroundColor: AppColors.white,
    width: 40,
    height: 40,
    position: 'relative',
  },
});
export default BackButtonScreenComponent;
