import {configureStore} from '@reduxjs/toolkit';
import rootReducers from './src/redux/rootReducers';

const Store = configureStore({
  
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
    reducer: rootReducers

});
export default Store;
