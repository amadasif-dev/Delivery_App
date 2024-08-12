import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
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
      <View style={[styles.cardBodyTitle, cardBodyTitle && {...cardBodyTitle}]}>
        <View style={{paddingHorizontal: 10}}>{icon && <props.icon />}</View>

        <Text style={{fontSize: 20, fontWeight: '800', color: AppColors.black}}>
          {title}
        </Text>

        <View
          style={{
            paddingHorizontal: '33%',
          }}>
          <Text style={[textStyle, {...textStyle}]}>{text}</Text>
        </View>
      </View>
      <View style={styles.horizontalLine} />

      <View
        style={[
          styles.cardBodySubtitleStyle,
          cardBodySubtitleStyle && {...cardBodySubtitleStyle},
        ]}>
        <Text
          style={[styles.textStyle, textStyle, {flex: 1, textAlign: 'center'}]}>
          {total}
        </Text>
        <View style={styles.verticalLine} />
        <Text
          style={[styles.textStyle, textStyle, {flex: 1, textAlign: 'center'}]}>
          {subTitle}
        </Text>
        <View style={styles.verticalLine} />
        <Text
          style={[styles.textStyle, textStyle, {flex: 1, textAlign: 'center'}]}>
          {visited}
        </Text>
      </View>
      <View style={styles.horizontalLine} />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}>
        <Text
          style={[
            styles.numStyle,
            numStyle,
            {flex: 1, textAlign: 'center', left: 10},
          ]}>
          {count1}
        </Text>
        <View style={[styles.verticalLine]} />
        <Text
          style={[
            styles.numStyle,
            numStyle,
            {flex: 1, textAlign: 'center', left: 10},
          ]}>
          {count2}
        </Text>
        <View style={[styles.verticalLine]} />
        <Text
          style={[
            styles.numStyle,
            numStyle,
            {flex: 1, textAlign: 'center', left: 10},
          ]}>
          {count3}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CardComponent;

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: AppColors.white,
    marginVertical: 10,
    borderRadius: 8,
    paddingVertical: 20,
    paddingHorizontal: 10,
    elevation: 3,
    shadowColor: AppColors.white,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 2,
  },
  cardBodyTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  verticalLine: {
    width: 1,
    backgroundColor: AppColors.black,
    height: '100%',
  },
  horizontalLine: {
    height: 2,
    backgroundColor: AppColors.black,
    marginVertical: 5,
  },
  cardBodySubtitleStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  textStyle: {
    fontSize: 16,
    color: AppColors.black,
  },
  numStyle: {
    fontSize: 16,
    color: AppColors.black,
  },
});
