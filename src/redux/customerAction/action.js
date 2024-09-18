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
      dispatch({
        type: FETCH_LIST_OF_CUSTOMERS_REQUEST,
      });
      const res = await axiosAgent.get(ApiConstants.baseUrl);
      dispatch({
        type: FETCH_LIST_OF_CUSTOMERS_SUCCESS,
        payload: res.data,
      });
      console.log('data', res.data);
    } catch (error) {
      dispatch({
        type: FETCH_LIST_OF_CUSTOMERS_FAILURE,
        payload: error.message,
      });
      showErrorSnackbar(error.toString());
    }
  };
};
