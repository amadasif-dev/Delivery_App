import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import AppColor from '../theme/AppColors';
import AppStrings from '../constants/AppStrings';
import {Formik} from 'formik';
import {loginValidationSchema} from '../validation/validation';
import InputTextComponents from '../components/TextInputComponent';
import {ButtonTypes} from '../components/ButtonComponent';
import AppColors from '../theme/AppColors';
import {useNavigation} from '@react-navigation/native';
import AppRouts from '../constants/AppRouts';

const LoginScreen = () => {
  const navigation = useNavigation();
  const [error, setError] = useState(null);

  const handleLogin = () => {
    try {
      navigation.navigate(AppRouts.dashboard)
    } catch (error) {
      setError('Incorrect Email & Password');
    }
  };
  return (
    <ScrollView
      style={{
        backgroundColor: AppColors.primary,
        flex: 1,
      }}>
      <View style={styles.body}>
        <Image source={AppImages.imgDelivery} style={styles.imgStyle} />
        <View style={styles.textbackground}>
          <Text style={[styles.textstyle, {fontSize: 19, fontWeight: '800'}]}>
            {AppStrings.deliveryApp}
          </Text>
        </View>
      </View>
      <View
        style={{
          paddingTop: 40,
          paddingHorizontal: 24,
        }}>
        <Text style={[styles.textstyle, {fontWeight: '800'}]}>
          {AppStrings.signin}
        </Text>
      </View>
      <View>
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
              <View style={[styles.container, {marginTop: 16}]}>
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
              <View style={[styles.container, {marginTop: 16}]}>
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
              <View style={{marginTop: 40}}>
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
        <View
          style={{
            paddingHorizontal: 25,
            paddingTop: 20,
            flexDirection: 'row',
          }}>
          <Text
            style={[
              {
                fontSize: 12,
                color: AppColors.white,
                fontFamily: 'Roboto-Light',
                fontWeight: '400',
                letterSpacing: -0.4,
                fontSize: 12,
              },
            ]}>
            {AppStrings.forgotPassword}
          </Text>
          <TouchableOpacity>
            <Text
              style={{
                fontFamily: 'Roboto-Bold',
                fontWeight: '400',
                letterSpacing: -0.4,
                fontSize: 12,
                color: AppColors.white,
              }}>
              {AppStrings.reset}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* <LoaderComponent isLoading={loader} color={AppColor.primary} size={45} /> */}
    </ScrollView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  textstyle: {
    fontFamily: 'Roboto-Bold',
    fontSize: 24,
    color: AppColors.white,
  },
  emailText: {
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    letterSpacing: -0.4,
    fontSize: 16,
    paddingHorizontal: 15,
    color: AppColors.black,
  },
  container: {
    marginTop: 32,
    marginHorizontal: 24,
    backgroundColor: AppColor.white,
    borderRadius: 15,
  },
  btnStyle: {
    width: 340,
    paddingVertical: 15,
    backgroundColor: AppColors.primary,
    marginTop: 16,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: AppColors.whiteTwo,
    shadowOffset: {width: 3, height: 1},
    shadowOpacity: 3,
    shadowRadius: 4,
    elevation: 5,
  },
  btnTypes: {
    width: 340,
    paddingVertical: 15,
    backgroundColor: AppColors.cardColor,
    marginTop: 16,
    borderRadius: 100,
  },
  btnText: {
    paddingHorizontal: 55,
  },
  errorText: {
    color: AppColor.red,
  },
  errorText: {
    color: AppColor.red,
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    paddingHorizontal: 25,
    marginTop: 5,
  },
  body: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },

  imgStyle: {
    width: 350,
    height: 155,
  },

  textbackground: {
    backgroundColor: AppColors.primary,
    paddingHorizontal: 130,
    paddingVertical: 20,
    borderRadius: 15,
    marginTop: 15,
    shadowColor: AppColors.whiteTwo,
    shadowOffset: {width: 5, height: 5},
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 5,
  },
});
