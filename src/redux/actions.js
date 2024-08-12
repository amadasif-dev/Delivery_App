import {FETCH_REQUEST} from './actionTypes';

export function fetchRequest(data) {
  return {
    type: FETCH_REQUEST,
    payload: data,
  };
}
