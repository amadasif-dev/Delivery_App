import {configureStore} from '@reduxjs/toolkit';
import rootReducers from './src/redux/rootReducers';

const Store = configureStore({
  reducer: rootReducers,
});
export default Store;
