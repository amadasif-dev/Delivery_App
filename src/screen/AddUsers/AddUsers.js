import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import CreateDB from '../../database/tables/CreateDB';
import InputTextComponents from '../../components/TextInputComponent';
import {ButtonTypes} from '../../components/ButtonComponent';
import AppStrings from '../../constants/AppStrings';
import AppColors from '../../theme/AppColors';
import {useDispatch, useSelector} from 'react-redux';
import {
  addUserToDB,
  fetchUsersFromDB,
} from '../../redux/userActionForDB/AddUsersDB';
import {useNavigation} from '@react-navigation/native';

const AddUsers = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
 

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

//   useEffect(() => {
//     dispatch(fetchUsersFromDB());
//   }, [dispatch]);

  const HandleDBAddUser = () => {
    if (name && email) {
      dispatch(addUserToDB(name, email));
      setEmail('');
      setName('');
      Alert.alert(
        'Success',
        'You are Registered Successfully',
        [
          {
            text: 'Ok',
          },
          navigation.navigate('UserList'),
        ],
        {cancelable: false},
      );
    } else {
      Alert.alert('Please fill out both fields');
    }
  };

//   const renderUserItem = ({item}) => (
//     <View style={styles.userContainer}>
//       <Text style={styles.userName}>{item.name}</Text>
//       <Text style={styles.userEmail}>{item.email}</Text>
//       <View style={styles.userActions}>
//         <TouchableOpacity
//         // onPress={() => handleEditUser(item)}
//         >
//           <Text style={styles.editButton}>Edit</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//         // onPress={() => handleDeleteUser(item.id)}
//         >
//           <Text style={styles.deleteButton}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
  return (
    <View style={styles.container}>
      <View style={styles.emailBoxStyle}>
        <InputTextComponents
          style={styles.emailText}
          placeholder={AppStrings.EnterYourName}
          secureTextEntry={false}
          onChangeText={setName}
          //   onBlur={handleBlur('password')}
          value={name}
        />
      </View>
      <View style={styles.emailBoxStyle}>
        <InputTextComponents
          style={styles.emailText}
          placeholder={AppStrings.emailAddress}
          secureTextEntry={false}
          onChangeText={setEmail}
          //   onBlur={handleBlur('password')}
          value={email}
        />
      </View>

      <View style={{marginTop: 40}}>
        <ButtonTypes
          style={styles.btnStyle}
          text={AppStrings.save}
          btnLabelStyle={styles.btnText}
          onPress={HandleDBAddUser}
        />
      </View>
      {/* <View>
        <FlatList
          data={users}
          keyExtractor={item => item.id}
          renderItem={renderUserItem}
          contentContainerStyle={styles.list}
        />
      </View> */}
    </View>
  );
};

export default AddUsers;

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.whiteTwo,
    flex: 1,
  },
  emailText: {
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    letterSpacing: -0.4,
    fontSize: 16,
    paddingHorizontal: 15,
    color: AppColors.black,
  },
});
