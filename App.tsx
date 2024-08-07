import React from 'react';
import {Text, View} from 'react-native';
import SplashScreen from './src/screen/SplashScreen';
import StackNavigation from './src/mainNavigation/StackNavigation';
import {NavigationContainer} from '@react-navigation/native';

const App = () => {
  return (
    <NavigationContainer>
      <StackNavigation />
    </NavigationContainer>
  );
};

export default App;
