import {
  FETCH_LIST_OF_CUSTOMERS_FAILURE,
  FETCH_LIST_OF_CUSTOMERS_REQUEST,
  FETCH_LIST_OF_CUSTOMERS_SUCCESS,
} from '../actionTypes';

const initialState = {
  listOfCustomerLoading: false,
  listOfCustomer: [],
  listOfCustomerError: '',
};

export const customerReducers = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_LIST_OF_CUSTOMERS_REQUEST:
      return {
        ...state,
        listOfCustomer: [],
        listOfCustomerError: null,
        listOfCustomerLoading: true,
      };
    case FETCH_LIST_OF_CUSTOMERS_SUCCESS:
      console.log('rd', action.payload);
      return {
        ...state,
        listOfCustomer: action.payload?.customers,
        listOfCustomerError: null,
        listOfCustomerLoading: false,
      };

    case FETCH_LIST_OF_CUSTOMERS_FAILURE:
      return {
        ...state,
        listOfCustomer: [],
        listOfCustomerError: action.payload,
        listOfCustomerLoading: false,
      };

    default:
      return state;
  }
};
