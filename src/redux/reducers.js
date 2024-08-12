import {FETCH_REQUEST} from './actionTypes';

const initailState = [];

export const Reducer = (state = initailState, action) => {
  switch (action.type) {
    case FETCH_REQUEST:
      return [...state, action.payload];

    default:
      return state;
  }
};
