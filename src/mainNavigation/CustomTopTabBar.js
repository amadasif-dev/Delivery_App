// CustomTabBar.js
import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AppColors from '../theme/AppColors';

const CustomTabBar = ({state, descriptors, navigation}) => {
  return (
    <View style={{backgroundColor: AppColors.white}}>
      <View style={styles.container}>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity key={index} onPress={onPress} style={styles.tab}>
              <Text
                style={[
                  styles.textStyle,
                  {color: isFocused ? AppColors.secondary : AppColors.gray},
                ]}>
                {options.tabBarLabel !== undefined
                  ? options.tabBarLabel
                  : options.title !== undefined
                  ? options.title
                  : route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
          margin: 45,
          marginTop: 12,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  textStyle: {
    fontSize: 15,
  },
});

export default CustomTabBar;
