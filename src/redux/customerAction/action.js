import AsyncStorage from '@react-native-async-storage/async-storage';
import {showErrorSnackbar} from '../../components/SnackbarComponent';
import ApiConstants from '../../constants/APIConstant';
import {axiosAgent} from '../../services/API';
import {
  FETCH_LIST_OF_CUSTOMERS_FAILURE,
  FETCH_LIST_OF_CUSTOMERS_REQUEST,
  FETCH_LIST_OF_CUSTOMERS_SUCCESS,
} from '../actionTypes';

export const fetchListOfCustomerAsync = () => {
  return async dispatch => {
    try {
      dispatch({type: FETCH_LIST_OF_CUSTOMERS_REQUEST});

      // Fetch data from API
      const res = await axiosAgent.get(ApiConstants.baseUrl);

      // Store data in Redux
      dispatch({
        type: FETCH_LIST_OF_CUSTOMERS_SUCCESS,
        payload: res.data,
      });

      // Save data to AsyncStorage
      await AsyncStorage.setItem('customerData', JSON.stringify(res.data));

      console.log('Data fetched and stored successfully:', res.data);
    } catch (error) {
      const cachedData = await AsyncStorage.getItem('customerData');

      if (cachedData) {
        dispatch({
          type: FETCH_LIST_OF_CUSTOMERS_SUCCESS,
          payload: JSON.parse(cachedData),
        });
        console.log(
          'Loaded cached data from AsyncStorage:',
          JSON.parse(cachedData),
        );
      } else {
        dispatch({
          type: FETCH_LIST_OF_CUSTOMERS_FAILURE,
          payload: error,
        });
        showErrorSnackbar(error.toString());
      }
    }
  };
};
