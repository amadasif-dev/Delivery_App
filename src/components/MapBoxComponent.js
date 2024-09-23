import React, {useEffect, useState} from 'react';
import {StyleSheet, View, TouchableOpacity, Text, Image} from 'react-native';
import MapboxGl, {
  Camera,
  LocationPuck,
  ShapeSource,
  SymbolLayer,
} from '@rnmapbox/maps';
import Geolocation from '@react-native-community/geolocation';
import AppIcons from '../constants/AppIcons';
import {featureCollection, point} from '@turf/helpers';
import AppImages from '../constants/AppImages';
// import scooters from '../LocationData/scooters.json';
// Set your Mapbox access token
MapboxGl.setAccessToken(
  'pk.eyJ1IjoidGVjaGFjdXJhY2N5IiwiYSI6ImNtMTh6OGMxNDE4NzgyanNjYTBncG1rYXUifQ.jg2tyHZoUAGNTBsP1em5dA',
);

// Disable telemetry
MapboxGl.setTelemetryEnabled(false);

const MapBoxComponent = () => {
  // const points = scooters.map(scooter => point([scooter.long, scooter.lat]));
  // const featureData = featureCollection([point]);
  // const [currentLocation, setCurrentLocation] = useState([
  //   67.124374, 24.924138,
  // ]); // Default coordinates (Karachi)
  const [zoomLevel, setZoomLevel] = useState(13); // Initial zoom level

  // Get current location
  useEffect(() => {
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        setCurrentLocation([longitude, latitude]);
      },
      error => console.log('Error getting location: ', error),
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  }, []);

  // Function to handle zoom in
  const zoomIn = () => {
    setZoomLevel(prevZoom => Math.min(prevZoom + 1, 20)); // Maximum zoom level is 20
  };

  // Function to handle zoom out
  const zoomOut = () => {
    setZoomLevel(prevZoom => Math.max(prevZoom - 1, 2)); // Minimum zoom level is 2
  };

  return (
    <View style={styles.container}>
      <MapboxGl.MapView
        style={styles.map}
        zoomEnabled={true}
        styleURL="mapbox://styles/mapbox/navigation-day-v1"
        rotateEnabled={true}>
        {/* Camera to focus on the current location and zoom level */}
        <Camera
          followZoomLevel={5}
          centerCoordinate={currentLocation}
          pitch={0}
          animationMode={'flyTo'}
          animationDuration={2000}
          followUserLocation
        />
        <LocationPuck
          puckBearing="heading"
          puckBearingEnabled
          pulsing={{isEnabled: true}}
        />
        <ShapeSource id="scooters" shape={featureData}>
          <SymbolLayer id="pin" />
          <Image source={AppImages.imgPin} style={styles.imgStyle} />
        </ShapeSource>
      </MapboxGl.MapView>

      {/* Zoom controls */}
      <View style={styles.zoomControls}>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomIn}>
          <Text style={styles.zoomText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomOut}>
          <Text style={styles.zoomText}>-</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MapBoxComponent;

const styles = StyleSheet.create({
  // container: {
  //   flex: 1,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  map: {
    width: '100%',
    height: '100%',
  },
  zoomControls: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    flexDirection: 'column',
    alignItems: 'center',
  },
  zoomButton: {
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    elevation: 3,
  },
  zoomText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  imgStyle: {
    width: 100,
    height: 100,
  },
});
