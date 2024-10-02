import {
  FETCH_ROUTE_FAILURE,
  FETCH_ROUTE_REQUEST,
  FETCH_ROUTE_SUCCESS,
} from '../actionTypes';

const initialState = {
  loading: false,
  pathRoute: null,
  // PathRouteDistance: null,
  error: '',
};

const routeReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ROUTE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_ROUTE_SUCCESS:
      return {
        ...state,
        loading: false,
        pathRoute: action.payload,
        // PathRouteDistance: action.payload,
      };
    case FETCH_ROUTE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default routeReducer;
