import {configureStore} from '@reduxjs/toolkit';
import rootReducers from './src/redux/rootReducers';

const Store = configureStore({
  reducer: rootReducers,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
});
export default Store;

