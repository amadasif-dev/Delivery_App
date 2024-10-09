import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import AppColors from '../theme/AppColors';

const CustomTabBar = ({state, descriptors, navigation}) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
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

      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: AppColors.white,
    paddingBottom: 10,
    marginTop: 40,
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  textStyle: {
    fontSize: 15,
    fontWeight: '400',
  },
  line: {
    position: 'absolute',
    bottom: 0,
    left: 40,
    right: 40,
    height: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomTabBar;
