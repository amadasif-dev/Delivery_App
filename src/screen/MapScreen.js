import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import MapBoxComponent from '../components/MapBoxComponent';
import GoogleMapComponent from './googleMap/googleMapComponent';

const MapScreen = () => {
  return (
    <View style={styles.container}>
      <GoogleMapComponent />
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
