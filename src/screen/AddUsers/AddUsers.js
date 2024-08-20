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
      <View style={{marginTop: 20}}>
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
  emailBoxStyle: {
    backgroundColor: ' #c2c0c0',
    borderRadius: 5,
    marginRight: 24,
    marginLeft: 24,
    marginTop: 15,
    shadowColor: '#225e6e',
    shadowOpacity: 0.1,
    shadowRadius: 0.5,
    shadowOffset: {width: 0, height: 1},
    elevation: 0.5,
  },
  btnStyle: {
    maxWidth: 350,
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
