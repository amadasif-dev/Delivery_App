import {Alert} from 'react-native';
import {
  ADD_USER_FAILURE,
  ADD_USER_SUCCESS,
  UPDATE_USER_FAILURE,
  UPDATE_USER_SUCCESS,
} from '../actionTypes';
import {db} from '../../database/tables/CreateDB';

export const addUserToDB = (name, email) => {
  return dispatch => {
    db.transaction(function (tx) {
      tx.executeSql(
        'INSERT INTO usersTable (name, email) VALUES (?, ?)',
        [name, email],
        (tx, results) => {
          console.log(results);
          if (results.rowsAffected > 0) {
            dispatch({
              type: ADD_USER_SUCCESS,
              payload: {name, email},
            });
          } else {
            console.log('Registration Failed');
            dispatch({
              type: ADD_USER_FAILURE,
            });
          }
        },
      );
    });
  };
};

export const fetchUsersFromDB = () => {
  return dispatch => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM usersTable',
        [],
        (tx, results) => {
          let users = [];
          for (let i = 0; i < results.rows.length; i++) {
            users.push(results.rows.item(i));
          }
          dispatch({
            type: FETCH_USERS_SUCCESS,
            payload: users,
          });
        },
        error => {
          console.log('Error fetching users', error);
          dispatch({
            type: FETCH_USERS_FAILURE,
          });
        },
      );
    });
  };
};

export const updateUserInDB = (id, name, email) => {
  return dispatch => {
    db.transaction(tx => {
      tx.executeSql(
        'UPDATE usersTable SET name = ?, email = ? WHERE id = ?',
        [name, email, id],
        (tx, results) => {
          if (results.rowsAffected > 0) {
            dispatch({
              type: UPDATE_USER_SUCCESS,
              payload: {id: id, name: name, email: email},
            });
            Alert.alert('Success', 'User updated successfully');
          } else {
            console.log('Update Failed');
            dispatch({
              type: UPDATE_USER_FAILURE,
            });
          }
        },
        error => {
          console.log('Error updating user', error);
          dispatch({
            type: UPDATE_USER_FAILURE,
          });
        },
      );
    });
  };
};
