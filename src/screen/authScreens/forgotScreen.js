import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import AppColors from '../../theme/AppColors';
import AppImages from '../../constants/AppImages';
import AppStrings from '../../constants/AppStrings';
import {AppFonts} from '../../constants/fontsFamily';
import {Formik} from 'formik';
import InputTextComponents from '../../components/TextInputComponent';
import {useNavigation} from '@react-navigation/native';
import {
  loginValidationSchema,
  signUpValidationSchema,
} from '../../validation/validation';
import {ButtonTypes} from '../../components/ButtonComponent';
import AppIcons from '../../constants/AppIcons';
import AppRouts from '../../constants/AppRouts';
import {useSelector} from 'react-redux';

const {width, height} = Dimensions.get('screen');

const ForgotScreen = () => {
  const theme = useSelector(state => state.themeReducer);
  const navigation = useNavigation();
  const [error, setError] = useState(null);

  const handleLogin = () => {
    try {
      navigation.navigate(AppRouts.login);
    } catch (error) {
      setError('Incorrect Email & Password');
    }
  };

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.backgroundColor}]}
      showsHorizontalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image source={AppImages.imgLogo} style={styles.imgStyle} />
      </View>
      <Text style={[styles.sigInStyles]}>{AppStrings.forgot}</Text>
      <View style={{bottom: 10}}>
        <Formik
          initialValues={{
            email: 'test@test.com',
            password: 'Admin@123',
            confirmPassword: 'Admin@123',
          }}
          onSubmit={values => {
            console.log(values);
            const {email, password, confirmPassword} = values;
            handleLogin(email, password, confirmPassword);
          }}
          validationSchema={signUpValidationSchema}>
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

              <View style={[styles.emailBoxStyle]}>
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
              <View style={{marginTop: 10}} />
              <Text style={[styles.fieldTextStyle, {color: theme.textColor}]}>
                {AppStrings.confirmPassword}
              </Text>
              <View style={styles.emailBoxStyle}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <AppIcons.icPassword width={20} height={20} />
                </View>
                <InputTextComponents
                  style={styles.emailText}
                  placeholder={AppStrings.confirmPassword}
                  secureTextEntry={true}
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  value={values.confirmPassword}
                />
              </View>
              {errors.confirmPassword && touched.confirmPassword && (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              )}

              <View style={{marginTop: 20}}>
                <ButtonTypes
                  style={styles.btnStyle}
                  text={AppStrings.save}
                  btnLabelStyle={styles.btnText}
                  onPress={handleSubmit}
                />
                {error && <Text style={styles.errorText}>{error}</Text>}
              </View>
            </>
          )}
        </Formik>
      </View>

      {/* <LoaderComponent isLoading={loader} color={AppColor.primary} size={45} /> */}
    </ScrollView>
  );
};

export default ForgotScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
    padding: 20,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgStyle: {
    height: 280,
    width: 280,
  },
  sigInStyles: {
    color: AppColors.secondary,
    fontSize: 24,
    elevation: 5,
    letterSpacing: 0.5,
    bottom: 30,
    // fontFamily: AppFonts.Bold,
    fontWeight: '600',
  },
  fieldTextStyle: {
    fontSize: 14,
    color: AppColors.black,
    fontFamily: AppFonts.Regular,
    letterSpacing: 0.5,
  },
  emailBoxStyle: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 10,
    elevation: 4,
  },
  emailText: {
    paddingHorizontal: 7,
    color: AppColors.black,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  errorText: {
    color: AppColors.red,
  },
  errorText: {
    color: AppColors.red,
    fontFamily: AppFonts.Regular,
    fontWeight: '400',
    marginTop: 5,
  },

  btnStyle: {
    width: width * 0.9,
    borderRadius: 10,
    backgroundColor: AppColors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    borderColor: AppColors.gray,
  },

  btnText: {
    color: AppColors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  textStyle: {
    color: AppColors.black,
    fontSize: 15,
    fontFamily: AppFonts.Regular,
    letterSpacing: 0.6,
  },
});
