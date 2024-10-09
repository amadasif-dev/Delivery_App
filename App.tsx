import React from 'react';
import StackNavigation from './src/mainNavigation/StackNavigation';
import {NavigationContainer} from '@react-navigation/native';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {StyleSheet, Text, View} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import Mapbox from '@rnmapbox/maps';
import MapView, {PROVIDER_GOOGLE} from 'react-native-maps';
Mapbox.setAccessToken(
  'pk.eyJ1IjoidGVjaGFjdXJhY2N5IiwiYSI6ImNtMWtrcWtkZjFiaXMyaXM4dGgwanlhZm4ifQ.C3IAsmR7MZKAH7NE74qhQg',
);
Mapbox.setTelemetryEnabled(false);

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
