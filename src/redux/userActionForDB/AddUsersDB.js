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
import {db} from '../../database/tables/CreateDB';

//  ADD USER FUNCTION
export const addUserToDB = (name, email) => {
  return dispatch => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO usersTable (name, email) VALUES (?, ?)',
        [name, email],
        (tx, results) => {
          console.log(results, tx);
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

// FETCH_USERS_SUCCESS FUNCTION
export const fetchUsersFromDB = () => {
  return async dispatch => {
    try {
      const users = await new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'SELECT * FROM usersTable',
            [],
            (tx, results) => {
              const users = [];
              for (let i = 0; i < results.rows.length; ++i) {
                users.push(results.rows.item(i));
              }
              resolve(users);
            },
            (tx, error) => {
              reject(error);
            },
          );
        });
      });
      dispatch({
        type: FETCH_USERS_SUCCESS,
        payload: users,
      });
    } catch (error) {
      console.log('Error fetching users', error);
      dispatch({
        type: FETCH_USERS_FAILURE,
        payload: error,
      });
    }
  };
};

// UPDATE USERS
export const updateUserInDB = (userId, name, email) => {
  return dispatch => {
    db.transaction(tx => {
      console.log(
        `UPDATE usersTable SET name = ${name}, email = ${email} WHERE user_id = ${userId}`,
      );
      tx.executeSql(
        'UPDATE usersTable SET name = ?, email = ? WHERE user_id = ?',
        [name, email, userId],
        (tx, results) => {
          if (results.rowsAffected > 0) {
            console.log('updated result:', results);
            dispatch({
              type: UPDATE_USER_SUCCESS,
              payload: {id: userId, name: name, email: email},
            });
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

// DELETE USER
export const deleteUserFromDB = userId => {
  return dispatch => {
    db.transaction(tx => {
      console.log(`DELETE FROM usersTable WHERE user_id = ${userId}`);
      tx.executeSql(
        'DELETE FROM usersTable WHERE user_id = ?',
        [userId],
        (tx, results) => {
          if (results.rowsAffected > 0) {
            dispatch({
              type: DELETE_USER_SUCCESS,
              payload: userId,
            });
          } else {
            console.log('Delete Failed');
            dispatch({
              type: DELETE_USER_FAILURE,
            });
          }
        },
        error => {
          console.log('Error deleting user', error);
          dispatch({
            type: DELETE_USER_FAILURE,
          });
        },
      );
    });
  };
};
