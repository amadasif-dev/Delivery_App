import {StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  MapView,
  Camera,
  LocationPuck,
  SymbolLayer,
  Images,
  ShapeSource,
  CircleLayer,
  LineLayer,
  UserLocation,
} from '@rnmapbox/maps';
import Geolocation from '@react-native-community/geolocation';
import {useDispatch, useSelector} from 'react-redux';
import {featureCollection, point, points} from '@turf/helpers';
import {fetchListOfCustomerAsync} from '../redux/customerAction/action';
import LoaderComponent from './LoaderComponent';
import AppColors from '../theme/AppColors';
import data from '../LocationData/data.json';
import {fetchRoute} from '../redux/MapBoxAction/action';
import routePath from '../LocationData/route.json';

const MapBoxComponent = props => {
  const {style} = props;
  const dispatch = useDispatch();
  const [currentLocation, setCurrentLocation] = useState([]);

  const {listOfCustomer, listOfCustomerLoading, listOfCustomerError} =
    useSelector(state => state.customerReducers);
  const {pathRoute} = useSelector(state => state.routeReducer);
  console.log('payload: ', pathRoute);

  const customerLocation = featureCollection(
    data.map(customer =>
      point([customer.lon, customer.lat], {customerLocation: customer}),
    ),
  );

  const location = customerLocation.features.map(x => x.geometry.coordinates);

  console.log('location', location);
  console.log('currentLocation', currentLocation);

  useEffect(() => {
    try {
      // dispatch(fetchListOfCustomerAsync());
      if (currentLocation.length > 0) {
        console.log('Current Location updated:', currentLocation);
      }
    } catch (error) {
      console.log('fetchListOfCustomerAsync', error);
    }
  }, [dispatch]);
 
  useEffect(() => { 
    userCurrentLocation();
  }, []);

  // useEffect(() => {
  //   if (currentLocation || location !== null) {
  //     dispatch(fetchRoute(currentLocation, location));
  //   }
  // }, [dispatch]); 

  const userCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        setCurrentLocation([longitude, latitude]);
      },
      error => {
        console.error('Error getting location:', error.message);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            console.error(
              'Permission denied. Please enable location services.',
            );
            break;
          case error.POSITION_UNAVAILABLE:
            console.error('Position unavailable. Please try again later.');
            break;
          case error.TIMEOUT:
            console.error('Timeout. Please try again.');
            break;
          default:
            console.error('Error getting location:', error);
        }
      },
      {enableHighAccuracy: false, timeout: 15000, maximumAge: 10000},
    );
  };

  return (
    <View style={{flex: 1}}>
      <MapView
        style={[styles.mapStyle, style && {...style}]}
        styleURL="mapbox://styles/mapbox/streets-v11">
        <Camera
          followZoomLevel={13}
          followUserLocation
          centerCoordinate={currentLocation}
          zoomLevel={15}
          pitch={60}
        />
        <LocationPuck
          pulsing={{isEnabled: true}}
          puckBearingEnabled
          puckBearing="heading"
        />
        <UserLocation
          androidRenderMode="gps"
          animated={true}
          showsUserHeadingIndicator={true}
        />
        <ShapeSource id="customers" shape={customerLocation} cluster>
          <SymbolLayer
            id="clusters_count"
            filter={['!', ['has', 'point_count']]}
            style={{
              textField: ['get', 'point_count'],
              textSize: 18,
              textColor: AppColors.white,
              textPitchAlignment: 'map',
            }}
          />
          <CircleLayer
            id="clusters"
            belowLayerID="clusters_count"
            filter={['has', 'point_count']}
            style={{
              circlePitchAlignment: 'map',
              circleColor: AppColors.red,
              circleRadius: 12,
              circleOpacity: 0.7,
              circleStrokeWidth: 2,
              circleStrokeColor: AppColors.white,
            }}
          />

          <SymbolLayer
            id="customer-icon"
            style={{
              iconImage: 'pin',
              iconSize: 0.1,
              iconAllowOverlap: true,
              iconAnchor: 'bottom',
            }}
          />
        </ShapeSource>
        {pathRoute && (
          <ShapeSource
            id="routeSource"
            lineMetrics={true}
            shape={{
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates: pathRoute,
              },
            }}>
            <LineLayer
              id="routeLineLayer"
              style={{
                lineColor: AppColors.red,
                lineCap: 'round',
                lineJoin: 'round',
                lineWidth: 4,
              }}
            />
          </ShapeSource>
        )}

        <Images
          images={{
            pin: require('../assets/images/pin.png'),
          }}
        />
      </MapView>
      {/* <LoaderComponent
        isLoading={listOfCustomerLoading}
        color={AppColors.secondary}
        size={45}
      /> */}
    </View>
  );
};

export default MapBoxComponent;

const styles = StyleSheet.create({
  pointMarker: {
    width: 10,
    height: 10,
    backgroundColor: AppColors.black,
    borderRadius: 50,
    borderColor: '#FFF',
    borderWidth: 2,
  },
  mapStyle: {
    flex: 1,
    width: '100%',
    height: '100%',
    
  },
});
