import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import AppStrings from '../constants/AppStrings';
import AppColors from '../theme/AppColors';

const CardComponent = props => {
  const {
    title,
    subTitle,
    total,
    visited,
    icon,
    onPress,
    cardContainerStyle,
    cardBodyTitle,
    count1,
    count2,
    count3,
    cardBodySubtitleStyle,
    textStyle,
    numStyle,
    text,
  } = props;
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.cardContainer,
        cardContainerStyle && {...cardContainerStyle},
      ]}>
      <View style={[styles.cardBodyTitle, cardBodyTitle & {...cardBodyTitle}]}>
        <View style={{paddingHorizontal: 20}}>
          {/* <AppIcons.icRetailer /> */}
          {icon && <props.icon />}
        </View>
        <Text style={{fontSize: 20, fontWeight: '800', color: AppColors.black}}>
          {title}
        </Text>
      </View>
      <View></View>

      <View style={styles.horizontalLine} />
      <View
        style={[
          styles.cardBodySubtitleStyle,
          cardBodySubtitleStyle && {...cardBodySubtitleStyle},
        ]}>
        <Text style={[styles.textStyle, textStyle, {left: 15, ...textStyle}]}>
          {total}
        </Text>
        <View style={styles.verticalLine} />
        <Text style={[styles.textStyle, textStyle && {...textStyle}]}>
          {subTitle}
        </Text>
        <View style={styles.verticalLine} />
        <Text style={[styles.textStyle, textStyle, {right: 20, ...textStyle}]}>
          {visited}
        </Text>
      </View>
      <View style={styles.horizontalLine} />
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}>
        <Text style={[styles.numStyle, numStyle, {left: 19, ...numStyle}]}>
          {count1}
        </Text>
        <View style={[styles.verticalLine, {right: 12}]} />
        <Text style={[styles.numStyle, numStyle, {right: 5, ...numStyle}]}>
          {count2}
        </Text>
        <View style={[styles.verticalLine, {right: 18}]} />
        <Text style={[styles.numStyle, numStyle, {right: 17, ...numStyle}]}>
          {count3}
        </Text>
      </View>
      <Text >{text}</Text>
    </TouchableOpacity>
  );
};

export default CardComponent;

const styles = StyleSheet.create({
  cardBodyTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  verticalLine: {
    width: 1,
    backgroundColor: AppColors.black,
    marginHorizontal: 10,
    height: '100%',
  },
  horizontalLine: {
    height: 1,
    backgroundColor: AppColors.black,
    marginVertical: 5,
    marginRight: 24,
    marginLeft: 24,
  },
});
