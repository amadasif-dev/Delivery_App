import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import React, {useRef, useEffect, useState} from 'react';
import MapView, {
  Callout,
  Circle,
  Polyline,
  Marker,
  PROVIDER_GOOGLE,
} from 'react-native-maps';
import {useDispatch, useSelector} from 'react-redux';
import Geolocation from '@react-native-community/geolocation';
import {fetchListOfCustomerAsync} from '../../redux/customerAction/action';
import LoaderComponent from '../../components/LoaderComponent';
import AppColors from '../../theme/AppColors';
import data from '../../LocationData/data.json';
import {fetchRoute} from '../../redux/MapBoxAction/action';
import MapViewDirections from 'react-native-maps-directions';

const GoogleMapComponent = props => {
  const {style, mapStyle} = props;
  const dispatch = useDispatch();
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isLocation, setIsLocation] = useState();
  const mapRef = useRef(null);

  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);

  const {pathRoute} = useSelector(state => state.routeReducer);
  // console.log('Path Route', pathRoute);

  const customerCoordinates = listOfCustomer.map(customer => ({
    latitude: customer.lon,
    longitude: customer.lat,
  }));

  const defaultLocation = {
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  useEffect(() => {
    dispatch(fetchListOfCustomerAsync());
  }, []);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          getCurrentLocation();
          dispatch(fetchRoute(currentLocation, customerCoordinates));
        } else {
          Alert.alert(
            'Permission Denied',
            'Location permission is required to show your current location on the map.',
          );
          setIsLocation(defaultLocation);
        }
      } catch (err) {
        console.warn(err);
        setIsLocation(defaultLocation);
      }
    } else {
      getCurrentLocation();
    }
  };

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        const location = {
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        };
        setIsLocation(location);
        setCurrentLocation(location);
      },
      error => {
        Alert.alert(
          'Error',
          `Failed to get your location: ${error.message}. Make sure your location is enabled.`,
        );
        setIsLocation(defaultLocation);
      },
    );
  };

  return (
    <View style={[styles.mapStyleContainer, {flex: 1}]}>
      <MapView
        zoomEnabled
        ref={mapRef}
        style={[styles.mapStyle, mapStyle && {...mapStyle}]}
        provider={PROVIDER_GOOGLE}
        region={isLocation || defaultLocation}
        followsUserLocation={true}
        showsMyLocationButton={true}
        showsUserLocation={true}>
        {/* {currentLocation && (
          <>
            <Marker
              title="You are here"
              description="This is your current location"
              coordinate={currentLocation}
            />
            <Circle
              center={currentLocation}
              radius={20}
              fillColor="rgba(30, 144, 255, 0.3)"
              strokeColor="blue"
            />
          </>
        )} */}

        {/* Render markers for customers from data */}
        {listOfCustomer.map(x => (
          <>
            <Marker
              // key={x.customer_id.toString()}
              coordinate={{
                latitude: x.lon,
                longitude: x.lat,
              }}
              title={x.customer_name}
              description={x.address.street}
              pinColor={AppColors.primary}
            />
            <Circle
              center={{
                latitude: x.lon,
                longitude: x.lat,
              }}
              radius={20}
              fillColor="rgba(34, 139, 34, 0.3)"
              strokeColor="green"
            />
          </>
        ))}
        {currentLocation && customerCoordinates.length > 0 && (
          <Polyline
            coordinates={[
              {
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
              },
              ...customerCoordinates,
            ]}
            strokeColor={'#000'}
            strokeWidth={3}
            lineDashPattern={[1]}
          />
        )}
        <MapViewDirections
          origin={isLocation || defaultLocation}
          destination={listOfCustomer[0]}
          apikey={'AIzaSyCaCSJ0BZItSyXqBv8vpD1N4WBffJeKhLQ'}
        />
      </MapView>

      {/* Show loader when fetching customers */}
      {/* <LoaderComponent
        isLoading={listOfCustomerLoading}
        color={AppColors.secondary}
        size={45}
      /> */}
    </View>
  );
};

export default GoogleMapComponent;

const styles = StyleSheet.create({
  mapStyleContainer: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  mapStyle: {
    width: '100%',
    height: '100%',
  },
});
