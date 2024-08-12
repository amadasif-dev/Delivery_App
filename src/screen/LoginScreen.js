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
      navigation.navigate(AppRouts.dashboard);
    } catch (error) {
      setError('Incorrect Email & Password');
    }
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.body}>
        <Image source={AppImages.imgDelivery} style={styles.imgStyle} />
      </View>
      <View
        style={{
          paddingTop: 50,
          paddingHorizontal: 24,
        }}>
        <Text style={[styles.textStyle, {fontWeight: '800', fontSize: 24}]}>
          {AppStrings.signin}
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
        <Text style={[styles.textStyle]}>{AppStrings.forgotPassword}</Text>
        <TouchableOpacity>
          <Text style={styles.textStyle}>{AppStrings.reset}</Text>
        </TouchableOpacity>
      </View>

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
    width: 300,
    paddingVertical: 15,
    backgroundColor: '#225e6e',
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: AppColor.black,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 5},
    elevation: 6,
  },

  btnText: {
    // paddingHorizontal: 55,
    color: AppColor.white,
    fontSize: 15,
    fontWeight: '700',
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

  textStyle: {
    fontSize: 12,
    color: AppColors.black,
    fontFamily: 'Roboto-Light',
    fontWeight: '400',
    letterSpacing: -0.4,
    fontSize: 15,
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
});
