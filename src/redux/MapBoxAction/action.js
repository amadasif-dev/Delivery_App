import axios from 'axios';
import {
  FETCH_ROUTE_FAILURE,
  FETCH_ROUTE_REQUEST,
  FETCH_ROUTE_SUCCESS,
} from '../actionTypes';
import {showErrorSnackbar} from '../../components/SnackbarComponent';
export const fetchRoute = (start, waypoints) => {
  return async dispatch => {
    try {
      dispatch({
        type: FETCH_ROUTE_REQUEST,
      });
      const coordinates = [start, ...waypoints]
        .filter(coord => coord.length === 2)
        .map(coord => coord.join(','))
        .join(';');
      const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${coordinates}?alternatives=true&annotations=distance%2Cduration%2Cspeed&exclude=motorway&geometries=geojson&language=en&overview=full&steps=true&access_token=pk.eyJ1IjoidGVjaGFjdXJhY2N5IiwiYSI6ImNtMWtrcWtkZjFiaXMyaXM4dGgwanlhZm4ifQ.C3IAsmR7MZKAH7NE74qhQg`;
      console.log('url', url);
      const response = await axios.get(url);
      console.log('Full API Response:', response.data);

      const routeData = response.data.routes[0].geometry.coordinates;

      console.log('Route coordinates:', routeData);
      console.log('coordinates', coordinates);
      console.log('start', start);
      console.log('Waypoint', waypoints);
      if (!routeData) {
        throw new Error('No route data found');
      }

      dispatch({
        type: FETCH_ROUTE_SUCCESS,
        payload: routeData
      });
    } catch (error) {
      console.error('Error fetching route:', error);
      dispatch({
        type: FETCH_ROUTE_FAILURE,
        payload: error.message,
      });
      showErrorSnackbar(error.toString());
    }
  };
};

// access_token =
//   pk.eyJ1IjoidGVjaGFjdXJhY2N5IiwiYSI6ImNtMWtrcWtkZjFiaXMyaXM4dGgwanlhZm4ifQ
//     .C3IAsmR7MZKAH7NE74qhQg;
