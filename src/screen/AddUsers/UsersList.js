import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import InputTextComponents from '../../components/TextInputComponent';
import {ButtonTypes} from '../../components/ButtonComponent';
import AppColors from '../../theme/AppColors';
import AppStrings from '../../constants/AppStrings';
import {
  deleteUserFromDB,
  fetchUsersFromDB,
  updateUserInDB,
} from '../../redux/userActionForDB/AddUsersDB';
import LoaderComponent from '../../components/LoaderComponent';

const UserList = () => {
  const dispatch = useDispatch();
  const {users, loading, updateLoading} = useSelector(
    state => state.userReducer,
  );
  const [editingUser, setEditingUser] = useState(null);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [dispatch]);

  const fetchUsers = () => {
    dispatch(fetchUsersFromDB());
  };

  const handleDeleteUser = user_id => {
    console.log(user_id);
    dispatch(deleteUserFromDB(user_id));
    fetchUsers();
  };

  const handleEditUser = user => {
    setEditingUser(user);
    setNewName(user.name);
    setNewEmail(user.email);
  };

  const handleSaveEdit = () => {
    if (!newName || !newEmail) {
      Alert.alert('Please fill out both fields');
      return;
    }

    try {
      dispatch(updateUserInDB(editingUser.user_id, newName, newEmail));
      setEditingUser(null);
      setNewName('');
      setNewEmail('');
      Alert.alert(
        'Success',
        'User updated successfully',
        [
          {
            text: 'Ok',
            onPress: () => fetchUsers(),
          },
        ],
        {cancelable: false},
      );
    } catch (error) {
      // Handle any errors that might occur
      Alert.alert(
        'Failed to update user',
        error.message || 'An error occurred',
      );
    }
  };

  const renderUserItem = ({item}) => (
    <View style={styles.userContainer}>
      <Text style={styles.userName}>{item.name}</Text>
      <Text style={styles.userEmail}>{item.email}</Text>
      <View style={styles.userActions}>
        <TouchableOpacity onPress={() => handleEditUser(item)}>
          <Text style={styles.editButton}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDeleteUser(item.user_id)}>
          <Text style={styles.deleteButton}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {editingUser && (
        <View style={styles.editContainer}>
          <View style={styles.emailBoxStyle}>
            <InputTextComponents
              style={styles.emailText}
              placeholder={AppStrings.EnterYourName}
              value={newName}
              onChangeText={setNewName}
            />
          </View>
          <View style={styles.emailBoxStyle}>
            <InputTextComponents
              style={styles.emailText}
              placeholder={AppStrings.emailAddress}
              value={newEmail}
              onChangeText={setNewEmail}
            />
          </View>
          <View style={styles.buttonContainer}>
            <ButtonTypes
              style={styles.btnStyle}
              text={AppStrings.save}
              btnLabelStyle={styles.btnText}
              onPress={handleSaveEdit}
            />
          </View>
        </View>
      )}
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={renderUserItem}
        contentContainerStyle={styles.list}
      />
      <LoaderComponent
        isLoading={loading || updateLoading}
        color={AppColors.primary}
        size={45}
      />
    </View>
  );
};

export default UserList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.whiteTwo,
    padding: 20,
  },
  userContainer: {
    backgroundColor: AppColors.white,
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    shadowColor: AppColors.darkPurple,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: {width: 1, height: 5},
    elevation: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: AppColors.black,
  },
  userEmail: {
    fontSize: 16,
    color: AppColors.black,
  },
  userActions: {
    flexDirection: 'row',
    marginTop: 10,
  },
  editButton: {
    marginRight: 15,
    color: AppColors.darkPurple,
    fontSize: 16,
  },
  deleteButton: {
    color: AppColors.red,
    fontSize: 16,
  },
  editContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: AppColors.white,
    marginBottom: 10,
    paddingHorizontal: 15,
    height: 40,
    borderColor: AppColors.lightGrey,
    borderWidth: 1,
    borderRadius: 5,
  },
  buttonContainer: {
    marginTop: 15,
  },
  saveButton: {
    backgroundColor: AppColors.blue,
  },
  list: {
    paddingBottom: 20,
  },
  emailText: {
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    letterSpacing: -0.4,
    fontSize: 16,
    paddingHorizontal: 15,
    color: AppColors.black,
  },
  emailBoxStyle: {
    backgroundColor: ' #c2c0c0',
    borderRadius: 5,
    marginTop: 15,
    shadowColor: '#225e6e',
    shadowOpacity: 0.1,
    shadowRadius: 0.5,
    shadowOffset: {width: 0, height: 1},
    elevation: 0.5,
  },
  btnStyle: {
    width: 300,
    paddingVertical: 15,
    backgroundColor: '#225e6e',
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: AppColors.black,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 5},
    elevation: 6,
  },

  btnText: {
    // paddingHorizontal: 55,
    color: AppColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
