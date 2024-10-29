import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import AppColors from '../../theme/AppColors';
import AppImages from '../../constants/AppImages';
import AppStrings from '../../constants/AppStrings';
import {AppFonts} from '../../constants/fontsFamily';
import {Formik} from 'formik';
import InputTextComponents from '../../components/TextInputComponent';
import {useNavigation} from '@react-navigation/native';
import {loginValidationSchema} from '../../validation/validation';
import {ButtonTypes} from '../../components/ButtonComponent';
import AppIcons from '../../constants/AppIcons';
import AppRouts from '../../constants/AppRouts';
import {useSelector} from 'react-redux';

// Get device screen width and height
const {width, height} = Dimensions.get('screen');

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
  const handleForgot = () => {
    try {
      navigation.navigate(AppRouts.forgotScreen);
    } catch (error) {
      console.log('Navigation Error', error);
    }
  };

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.backgroundColor}]}
      showsHorizontalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image
          source={AppImages.imgLogo}
          style={styles.imgStyle}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.sigInStyles}>{AppStrings.sigIn}</Text>
      <View>
        <Formik
          initialValues={{
            email: 'test@test.com',
            password: 'Admin@123',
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
              <Text style={[styles.fieldTextStyle, {color: theme.textColor}]}>
                {AppStrings.emailAddress}
              </Text>

              <View style={styles.emailBoxStyle}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <AppIcons.icEmail width={20} height={20} />
                </View>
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
              <View style={{marginTop: 10}} />
              <Text style={[styles.fieldTextStyle, {color: theme.textColor}]}>
                {AppStrings.enterPassword}
              </Text>
              <View style={styles.emailBoxStyle}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <AppIcons.icPassword width={20} height={20} />
                </View>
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
              <View style={{marginTop: 35}}>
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
          onPress={handleForgot}
          style={{
            marginTop: 10,
            flexDirection: 'row',
          }}>
          <Text style={[styles.textStyle, {color: theme.textColor}]}>
            {AppStrings.forgotPassword}
          </Text>
          <Text style={[styles.textStyle, {color: theme.textColor}]}>
            {AppStrings.reset}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: width * 0.05,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgStyle: {
    height: height * 0.35,
    width: width * 0.7,
  },
  sigInStyles: {
    color: AppColors.secondary,
    fontSize: height * 0.03,
    letterSpacing: 0.5,
    bottom: 28,
    fontWeight: '600',
  },
  fieldTextStyle: {
    fontSize: width * 0.04,
    letterSpacing: 0.5,
  },
  emailBoxStyle: {
    backgroundColor: AppColors.lightBlue,
    width: width * 0.9,
    borderRadius: 10,
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 10,
    elevation: 3,
  },
  emailText: {
    paddingHorizontal: 7,
    color: AppColors.black,
  },
  errorText: {
    color: AppColors.red,
    fontWeight: '400',
    marginTop: 5,
  },
  btnStyle: {
    width: width * 0.9,
    borderRadius: 10,
    backgroundColor: AppColors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  btnText: {
    color: AppColors.white,
    fontSize: width * 0.05,
    fontWeight: '700',
    textAlign: 'center',
  },
  textStyle: {
    fontSize: width * 0.04,
    letterSpacing: 0.6,
  },
});
