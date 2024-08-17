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
  fetchUsersFromDB,
  updateUserInDB,
} from '../../redux/userActionForDB/AddUsersDB';

const UserList = () => {
  const dispatch = useDispatch();
  const users = useSelector(state => state.userReducer.users);
  const [editingUser, setEditingUser] = useState(null);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  useEffect(() => {
    dispatch(fetchUsersFromDB());
  }, [dispatch]);

  //   const handleDeleteUser = userId => {
  //     Alert.alert(
  //       'Delete User',
  //       'Are you sure you want to delete this user?',
  //       [
  //         {
  //           text: 'Cancel',
  //           style: 'cancel',
  //         },
  //         {
  //           text: 'Delete',
  //           onPress: () => dispatch(deleteUserFromDB(userId)),
  //         },
  //       ],
  //       {cancelable: false},
  //     );
  //   };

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
    dispatch(updateUserInDB(editingUser.id, newName, newEmail));
    try {
      setEditingUser(null);
      setNewName('');
      setNewEmail('');
    } catch (error) {
      Alert.alert('Failed to update user', error.message);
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
        <TouchableOpacity
        //  onPress={() => handleDeleteUser(item.id)}
        >
          <Text style={styles.deleteButton}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {editingUser && (
        <View style={styles.editContainer}>
          <InputTextComponents
            style={styles.input}
            placeholder={AppStrings.EnterYourName}
            value={newName}
            onChangeText={setNewName}
          />
          <InputTextComponents
            style={styles.input}
            placeholder={AppStrings.emailAddress}
            value={newEmail}
            onChangeText={setNewEmail}
          />
          <View style={styles.buttonContainer}>
            <ButtonTypes
              style={styles.saveButton}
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
    backgroundColor: AppColors.lightGrey,
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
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
    color: AppColors.blue,
  },
  deleteButton: {
    color: AppColors.red,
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
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: AppColors.blue,
  },
  list: {
    paddingBottom: 20,
  },
});
