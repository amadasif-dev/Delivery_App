import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import AppColors from '../theme/AppColors';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

const CustomTabBar = ({state, descriptors}) => {
  const navigation = useNavigation();
  const theme = useSelector(state => state.themeReducer);

  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = options.title || route.name;

        return (
          <View key={route.key} style={styles.tabItem}>
            <TouchableOpacity
              onPress={() => {
                const currentRoute = state.routes[state.index];
                const params = currentRoute.params || {};

                navigation.navigate(route.name, params);
              }}
              style={[
                styles.tabButton,
                {
                  backgroundColor:
                    state.index === index
                      ? AppColors.secondary
                      : AppColors.white,
                },
              ]}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color: state.index === index ? 'white' : AppColors.gray,
                  },
                ]}>
                {label}
              </Text>
            </TouchableOpacity>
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
    paddingBottom: 10,
    borderRadius: 9,
    overflow: 'hidden',
    marginHorizontal: 10,
    marginTop: 10,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },
  line: {
    position: 'absolute',
    bottom: 0,
    left: 30,
    right: 30,
    height: 1,
    backgroundColor: 'black',
  },
  tabItem: {
    paddingVertical: 10,
    borderRadius: 10,
  },
});

export default CustomTabBar;
