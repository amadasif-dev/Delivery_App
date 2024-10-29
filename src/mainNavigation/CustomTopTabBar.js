import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import AppColors from '../theme/AppColors';
import {useDispatch, useSelector} from 'react-redux';

const CustomTabBar = ({state, descriptors}) => {
  const theme = useSelector(state => state.themeReducer);
  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = options.title || route.name;

        return (
          <View key={route.key} style={styles.tabItem}>
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    state.index === index
                      ? AppColors.secondary
                      : AppColors.gray,
                },
              ]}>
              {label}
            </Text>
          </View>
        );
      })}

      <View style={[styles.line, {backgroundColor: theme.textColor}]} />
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
