import React from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';
import AppColors from '../theme/AppColors';

export const ButtonTypes = props => {
  const {text, icon, onPress, style, btnLabelStyle, subtext} = props;
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        style={[styles.button, styles.buttonText, style && {...style}]}>
        {icon && <props.icon />}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={
              btnLabelStyle !== undefined
                ? [styles.buttonText, btnLabelStyle]
                : [styles.buttonText, {...btnLabelStyle}]
            }>
            {text}
          </Text>
          <Text style={{fontSize: 14, fontWeight: '600'}}>{subtext}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: AppColors.darkPurple,
    width: 274,
    height: 50,
    borderRadius: 50,
    padding: 10,
    elevation: 5,
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: AppColors.white,
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    paddingHorizontal: 5,
  },
});
