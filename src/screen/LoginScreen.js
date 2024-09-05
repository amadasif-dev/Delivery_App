import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import AppStrings from '../constants/AppStrings';
import {Formik} from 'formik';
import {loginValidationSchema} from '../validation/validation';
import InputTextComponents from '../components/TextInputComponent';
import {ButtonTypes} from '../components/ButtonComponent';
import AppColors from '../theme/AppColors';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../constants/AppRouts';
import {useSelector} from 'react-redux';

const LoginScreen = () => {
  const theme = useSelector(state => state.themeReducer);
  const navigation = useNavigation();
  const [error, setError] = useState(null);

  const handleLogin = () => {
    try {
      navigation.navigate(AppRouts.dashboard);
    } catch (error) {
      setError('Incorrect Email & Password');
    }
  };
  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View style={{marginTop: 10, marginLeft: 20}}>
        <Image source={AppImages.imgLogo} style={styles.imgStyle} />
      </View>
      <View
        style={{
          paddingHorizontal: 26,
        }}>
        <Text
          style={[
            styles.textStyle,
            {
              fontWeight: '800',
              fontSize: 24,
              color: theme.textColor,
            },
          ]}>
          {AppStrings.login}
        </Text>
      </View>

      <Formik
        initialValues={{
          email: 'test@gmail.com',
          password: 'Admin123@',
        }}
        onSubmit={values => {
          console.log(values);
          const {email, password} = values;
          handleLogin(email, password);
        }}
        validationSchema={loginValidationSchema}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
        }) => (
          <>
            <View style={styles.emailBoxStyle}>
              <InputTextComponents
                style={styles.emailText}
                placeholder={AppStrings.emailAddress}
                keyboardType={'email-address'}
                secureTextEntry={false}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
              />
            </View>
            {errors.email && touched.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
            <View style={styles.emailBoxStyle}>
              <InputTextComponents
                style={styles.emailText}
                placeholder={AppStrings.password}
                secureTextEntry={true}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
              />
            </View>
            {errors.password && touched.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
            <View style={{marginTop: 20}}>
              <ButtonTypes
                style={styles.btnStyle}
                text={AppStrings.login}
                btnLabelStyle={styles.btnText}
                onPress={handleSubmit}
              />
              {error && <Text style={styles.errorText}>{error}</Text>}
            </View>
          </>
        )}
      </Formik>

      <TouchableOpacity
        style={{
          paddingHorizontal: 25,
          paddingTop: 20,
          flexDirection: 'row',
        }}>
        <Text style={[styles.textStyle, {color: theme.textColor}]}>
          {AppStrings.forgotPassword}
        </Text>
        <Text style={[styles.textStyle, {color: theme.textColor}]}>
          {AppStrings.reset}
        </Text>
      </TouchableOpacity>

      {/* <LoaderComponent isLoading={loader} color={AppColor.primary} size={45} /> */}
    </ScrollView>
  );
};

export default LoginScreen;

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

  btnStyle: {
    width: 360,
    borderRadius: 10,
    backgroundColor: '#f4b710',
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 5},
    elevation: 3,
    borderColor: AppColors.gray,
    borderWidth: 2,
  },

  btnText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '700',
  },
  errorText: {
    color: AppColors.red,
  },
  errorText: {
    color: AppColors.red,
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    paddingHorizontal: 25,
    marginTop: 5,
  },

  imgStyle: {
    width: 350,
    height: 350,
  },

  textStyle: {
    fontSize: 15,
    color: AppColors.black,
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    letterSpacing: -0.4,
    fontSize: 15,
  },
  emailBoxStyle: {
    backgroundColor: '#beb9b5',
    borderRadius: 10,
    marginRight: 24,
    marginLeft: 24,
    marginTop: 15,
    shadowOpacity: 0.1,
    shadowRadius: 0.5,
    shadowOffset: {width: 0, height: 1},
    elevation: 5,
    borderColor: AppColors.gray,
    borderWidth: 2,
  },
});
