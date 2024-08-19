import {Alert, StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import InputTextComponents from '../../components/TextInputComponent';
import {ButtonTypes} from '../../components/ButtonComponent';
import AppStrings from '../../constants/AppStrings';
import AppColors from '../../theme/AppColors';
import {useDispatch} from 'react-redux';
import {addUserToDB} from '../../redux/userActionForDB/AddUsersDB';
import {useNavigation} from '@react-navigation/native';

const AddUsers = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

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
            onPress: navigation.navigate('UserList'),
          },
        ],
        {cancelable: false},
      );
    } else {
      Alert.alert('Please fill out both fields');
    }
  };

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
