import React, {Component} from 'react';
import {View, TextInput, StyleSheet} from 'react-native';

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
  } = props;
  return (
    <View>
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
    </View>
  );
};

export default InputTextComponents;
