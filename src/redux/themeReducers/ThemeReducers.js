import {darkTheme, lightTheme} from '../../constants/AppTheme';
import {TOGGLE_THEME} from '../actionTypes';

const initialState = lightTheme;

const themeReducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_THEME:
      return state.mode === 'light' ? darkTheme : lightTheme;
    default:
      return state;
  }
};

export default themeReducer;
