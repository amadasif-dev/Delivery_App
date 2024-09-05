import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Switch,
} from 'react-native';
import React, {useState} from 'react';
import AppColors from '../../theme/AppColors';
import AppIcons from '../../constants/AppIcons';
import {toggleTheme} from '../../redux/themeAction/ThemeAction';
import {useDispatch, useSelector} from 'react-redux';
import {blue} from 'react-native-reanimated/lib/typescript/Colors';

const data = [
  {
    id: 1,
    title: 'profile Edit',
  },
  {
    id: 2,
    title: 'profile Edit',
  },
  {
    id: 3,
    title: 'profile Edit',
  },
  {
    id: 4,
    title: 'profile Edit',
  },
];

const Settings = () => {
  const theme = useSelector(state => state.themeReducer);
  const [isEnabled, setIsEnabled] = useState(theme.mode === 'dark');
  const dispatch = useDispatch();
  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState);
    dispatch(toggleTheme());
  };
  const renderItems = ({item}) => {
    return (
      <TouchableOpacity
        style={[styles.bodyContainer, {backgroundColor: theme.cardBoxColor}]}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <TouchableOpacity>
            <Text style={[styles.cardText, {color: theme.textColor}]}>
              {item.title}
            </Text>
          </TouchableOpacity>
          {theme.mode === 'light' ? (
            <AppIcons.icArrowRight />
          ) : (
            <AppIcons.icArrowRightWhite />
          )}
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={[styles.container, {backgroundColor: theme.backgroundColor}]}>
      <View>
        <FlatList
          data={data}
          renderItem={renderItems}
          keyExtractor={items => items.id.toString()}
        />
      </View>
      <View
        style={[styles.bodyContainer, {backgroundColor: theme.cardBoxColor}]}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={[styles.cardText, {color: theme.textColor}]}>
            Change Theme
          </Text>
          <Switch
            trackColor={{false: '#8E6CEF', true: AppColors.white}}
            thumbColor={isEnabled ? AppColors.black : AppColors.black}
            ios_backgroundColor={AppColors.red}
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.whiteTwo,
    padding: 24,
  },
  bodyContainer: {
    backgroundColor: AppColors.white,
    borderRadius: 24,
    marginTop: 10,
    paddingVertical: 20,
    paddingHorizontal: 15,
    shadowOffset: {width: 10, height: 2},
    shadowColor: AppColors.whiteTwo,
    shadowOpacity: 3,
    elevation: 4,
    borderColor: AppColors.gray,
    borderWidth: 1,
  },
  cardText: {
    fontSize: 15,
    fontWeight: '800',
  },
});
export default Settings;
