import {combineReducers} from 'redux';
import {Reducer} from './reducers';
import userReducer from './userReduce/userReduce';
import themeReducer from './themeReducers/ThemeReducers';
import {customerReducers} from './customerReducers/reducers';
import routeReducer from './mapBoxReducers/reducers';

export default combineReducers({
  Reducer,
  userReducer,
  themeReducer,
  customerReducers,
  routeReducer,
});
