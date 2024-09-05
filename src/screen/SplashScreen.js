import {Image, StatusBar, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AppRouts from '../constants/AppRouts';
import AppColors from '../theme/AppColors';
import AppImages from '../constants/AppImages';
import AppStrings from '../constants/AppStrings';
import {useSelector} from 'react-redux';

const SplashScreen = () => {
  const theme = useSelector(state => state.themeReducer);

  const navigation = useNavigation();

  useEffect(() => {
    HandleLogin();
  }, [navigation]);

  //   Handle Login
  const HandleLogin = () => {
    const timer = setTimeout(() => {
      navigation.navigate(AppRouts.login);
    }, 3000); 
    return () => clearTimeout(timer);
  };
  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View style={styles.body}>
        <Image source={AppImages.imgLogo} style={styles.imgStyle} />
        <View style={styles.textbackground}>
          {/* <Text style={styles.textstyle}>{AppStrings.deliveryApp}</Text> */}
        </View>
      </View>
      <StatusBar
        animated={true}
        backgroundColor={theme.backgroundColor}
        barStyle={theme.statusBarStyle}
        // showHideTransition={statusBarTransition}
        // hidden={hidden}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  body: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '30%',
    marginRight: 35,
  },

  imgStyle: {
    width: 450,
    height: 450,
  },
  // textstyle: {
  //   fontFamily: 'Roboto-Bold',
  //   fontSize: 30,
  //   color: AppColors.black,
  //   fontWeight: 'bold',
  // },
  // textbackground: {

  //   borderRadius: 10,
  //   shadowColor: AppColors.white,
  //   shadowOffset: {width: 1, height: 2},
  //   shadowOpacity: 1,
  //   shadowRadius: 4,
  //   elevation: 5,
  // },
});
