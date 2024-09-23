import React, {useEffect, useState} from 'react';
import StackNavigation from './src/mainNavigation/StackNavigation';
import {NavigationContainer} from '@react-navigation/native';
import {
  initialWindowMetrics,
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import {Platform, StatusBar, StyleSheet, Text, View} from 'react-native';
import AppColors from './src/theme/AppColors';
import {useSelector} from 'react-redux';
import MapBoxComponent from './src/components/MapBoxComponent';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

// const STYLES = ['default', 'dark-content', 'light-content'];
const App = () => {
  // const [statusBarStyle, setStatusBarStyle] = useState(STYLES[1]);

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <GestureHandlerRootView>
        <NavigationContainer>
          <StackNavigation />
        </NavigationContainer>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export default App;
const styles = StyleSheet.create({
  // statusBarStyle: {
  //   backgroundColor: 'black',
  //   paddingTop: Platform.OS === 'android' ? 25 : 0,
  // },
});
