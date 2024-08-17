import {combineReducers} from 'redux';
import {Reducer} from './reducers';
import userReducer from './userReduce/userReduce';

export default combineReducers({
  Reducer,
  userReducer,
});
