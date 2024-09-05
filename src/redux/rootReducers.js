import {combineReducers} from 'redux';
import {Reducer} from './reducers';
import userReducer from './userReduce/userReduce';
import themeReducer from './themeReducers/ThemeReducers';

export default combineReducers({
  Reducer,
  userReducer,
  themeReducer,
});
