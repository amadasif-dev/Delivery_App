import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import MapBoxComponent from '../components/MapBoxComponent';

const MapScreen = () => {
  return (
    <View style={styles.container}>
      <MapBoxComponent />
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
