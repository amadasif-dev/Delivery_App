import {View, Text} from 'react-native';
import React from 'react';
import BackButtonScreenComponent from './BackButtonComponents';
import AppColors from '../theme/AppColors';

const HeaderCompnent = () => {
  return (
    <View
      style={{
        paddingTop: 15,
        flexDirection: 'row',
        paddingHorizontal: 24,
        backgroundColor: AppColors.whiteTwo,
        paddingVertical: 10,
        borderRadius: 10,
      }}>
      <BackButtonScreenComponent />
      {/* <AppIcons.icPBL height={50} withd={30} /> */}
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text style={[styles.cardText, {left: 65}]}>Retailer List</Text>
      </View>
    </View>
  );
};

export default HeaderCompnent;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.primary,
  },

  cardText: {
    color: AppColors.black,
    fontSize: 20,
    fontWeight: '800',
  },
});
