import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AppRouts from '../constants/AppRouts';
import AppColors from '../theme/AppColors';
import AppImages from '../constants/AppImages';
import AppStrings from '../constants/AppStrings';
import {useSelector} from 'react-redux';

const {width, height} = Dimensions.get('window');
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
      <View style={{marginTop: '35%'}} />
      <View style={styles.body}>
        <Image source={AppImages.imgLogo} style={styles.imgStyle}
        resizeMode='contain' />
      </View>
      <StatusBar
        animated={true}
        backgroundColor={theme.backgroundColor}
        barStyle={theme.statusBarStyle}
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
  },

  imgStyle: {
    width: '100%',
    height: '70%',
    alignItems: 'center',
    marginRight: 25,
  },
});
