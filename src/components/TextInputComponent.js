import React, {Component} from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import AppIcons from '../constants/AppIcons';

const InputTextComponents = props => {
  const {
    placeholder,
    style,
    obscure,
    onChangeText,
    onBlur,
    value,
    keyboardType,
    secureTextEntry,
    placeholderTextColor,
    icon,
    iconStyle,
  } = props;
  return (
    <View style={{flexDirection: 'row'}}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        style={style}
        obscure={obscure}
        onChangeText={onChangeText}
        onBlur={onBlur}
        value={value}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
      />
      {icon && <props.icon style={[iconStyle && {...iconStyle}]} />}
    </View>
  );
};

export default InputTextComponents;
