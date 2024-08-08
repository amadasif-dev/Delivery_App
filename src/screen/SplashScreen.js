import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AppRouts from '../constants/AppRouts';
import AppColors from '../theme/AppColors';
import AppImages from '../constants/AppImages';
import AppStrings from '../constants/AppStrings';

const SplashScreen = () => {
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
    <View style={styles.container}>
      <View style={styles.body}>
        <Image source={AppImages.imgDelivery} style={styles.imgStyle} />
        <View
          style={styles.textbackground}>
          <Text style={styles.textstyle}>{AppStrings.deliveryApp}</Text>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.primary,
  },
  body: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: "50%",
  },

  imgStyle: {
    width: 350,
    height: 155,
  },
  textstyle: {
    fontFamily: 'Roboto-Bold',
    fontSize: 20,
    color: AppColors.white,
  },
  textbackground: {
    backgroundColor: AppColors.primary,
    paddingHorizontal: 140,
    paddingVertical: 20,
    borderRadius: 20,
    marginTop: 15,
    shadowColor: AppColors.white,
    shadowOffset: {width: 1, height: 2},
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 5,
  },
});
