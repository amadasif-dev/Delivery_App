import {
  ADD_USER_FAILURE,
  ADD_USER_SUCCESS,
  DELETE_USER_FAILURE,
  DELETE_USER_SUCCESS,
  FETCH_USERS_FAILURE,
  FETCH_USERS_SUCCESS,
  UPDATE_USER_FAILURE,
  UPDATE_USER_SUCCESS,
} from '../actionTypes';

const initialState = {
  users: [],
  loading: false,
  error: null,
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        users: action.payload,
        loading: false,
      };
    case FETCH_USERS_FAILURE:
      return {
        ...state,
        error: 'Failed to fetch users',
        loading: false,
      };
    case ADD_USER_SUCCESS:
      return {
        ...state,
        users: [...state.users, action.payload],
      };
    case ADD_USER_FAILURE:
      return {
        ...state,
        error: 'Failed to add user',
      };
    case UPDATE_USER_SUCCESS:
      return {
        ...state,
        users: state.users.map(user =>
          user.id === action.payload.id
            ? {...user, name: action.payload.name, email: action.payload.email}
            : user,
        ),
      };
    case UPDATE_USER_FAILURE:
      return {
        ...state,
        error: 'Failed to update user',
      };
    case DELETE_USER_SUCCESS:
      return {
        ...state,
        users: state.users.filter(user => user.id !== action.payload),
      };
    case DELETE_USER_FAILURE:
      return {
        ...state,
        error: 'Failed to delete user',
      };
    default:
      return state;
  }
};

export default userReducer;
