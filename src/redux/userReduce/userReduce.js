import {
  ADD_USER_FAILURE,
  ADD_USER_SUCCESS,
  DELETE_USER_FAILURE,
  DELETE_USER_SUCCESS,
  FETCH_USERS_FAILURE,
  FETCH_USERS_PROCESS,
  FETCH_USERS_SUCCESS,
  UPDATE_USER_FAILURE,
  UPDATE_USER_PROCESS,
  UPDATE_USER_SUCCESS,
} from '../actionTypes';

const initialState = {
  users: [],
  loading: false,
  updateLoading: false,
  error: null,
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    // users data fetch
    case FETCH_USERS_PROCESS:
      return {
        ...state,
        users: [...action.payload],
        loading: true,
      };
    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        users: [...action.payload],
        loading: false,
      };
    case FETCH_USERS_FAILURE:
      return {
        ...state,
        error: 'Failed to fetch users',
        loading: false,
      };

    // add users data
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
    // update users data
    case UPDATE_USER_PROCESS:
      return {
        ...state,
        updateLoading: true,
        error: 'Failed to fetch users',
      };
    case UPDATE_USER_SUCCESS:
      return {
        ...state,
        users: state.users.map(user =>
          user.userId === action.payload.id
            ? {...user, name: action.payload.name, email: action.payload.email}
            : user,
        ),
        updateLoading: false,
      };
    case UPDATE_USER_FAILURE:
      return {
        ...state,
        error: 'Failed to update user',
        updateLoading: false,
      };

    //delete users data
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
