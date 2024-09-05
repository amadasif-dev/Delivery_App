import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import AppColors from '../theme/AppColors';
import {useSelector} from 'react-redux';

const CardComponent = props => {
  const theme = useSelector(state => state.themeReducer);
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
        cardContainerStyle && {
          ...cardContainerStyle,
          backgroundColor: theme.cardBoxColor,
        },
      ]}>
      <View style={[styles.cardBodyTitle, cardBodyTitle && {...cardBodyTitle}]}>
        <View style={{paddingHorizontal: 10}}>{icon && <props.icon />}</View>

        <Text
          style={{
            fontSize: 20,
            fontWeight: '800',
            color: theme.mode === 'light' ? theme.textColor : AppColors.white,
          }}>
          {title}
        </Text>

        <View
          style={{
            paddingHorizontal: '33%',
          }}>
          <Text style={[textStyle, {...textStyle, color: theme.textColor}]}>
            {text}
          </Text>
        </View>
      </View>
      <View
        style={[
          styles.horizontalLine,
          {
            backgroundColor:
              theme.mode === 'light' ? theme.textColor : AppColors.white,
          },
        ]}
      />

      <View
        style={[
          styles.cardBodySubtitleStyle,
          cardBodySubtitleStyle && {...cardBodySubtitleStyle},
        ]}>
        <Text
          style={[
            styles.textStyle,
            textStyle,
            {
              flex: 1,
              textAlign: 'center',
              color: theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}>
          {total}
        </Text>
        <View
          style={[
            styles.verticalLine,
            {
              backgroundColor:
                theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}
        />
        <Text
          style={[
            styles.textStyle,
            textStyle,
            {flex: 1, textAlign: 'center', color: theme.textColor},
          ]}>
          {subTitle}
        </Text>
        <View
          style={[
            styles.verticalLine,
            {
              backgroundColor:
                theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}
        />
        <Text
          style={[
            styles.textStyle,
            textStyle,
            {flex: 1, textAlign: 'center', color: theme.textColor},
          ]}>
          {visited}
        </Text>
      </View>
      <View
        style={[
          styles.horizontalLine,
          {
            backgroundColor:
              theme.mode === 'light' ? theme.textColor : AppColors.white,
          },
        ]}
      />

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
            {
              flex: 1,
              textAlign: 'center',
              left: 10,
              color: theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}>
          {count1}
        </Text>
        <View
          style={[
            styles.verticalLine,
            {
              backgroundColor:
                theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}
        />
        <Text
          style={[
            styles.numStyle,
            numStyle,
            {
              flex: 1,
              textAlign: 'center',
              left: 10,
              color: theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}>
          {count2}
        </Text>
        <View
          style={[
            styles.verticalLine,
            {
              backgroundColor:
                theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
          ]}
        />
        <Text
          style={[
            styles.numStyle,
            numStyle,
            {
              flex: 1,
              textAlign: 'center',
              left: 10,
              color: theme.mode === 'light' ? theme.textColor : AppColors.white,
            },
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
