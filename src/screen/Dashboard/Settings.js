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
      <TouchableOpacity style={[styles.bodyContainer]}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <TouchableOpacity>
            <Text style={[styles.cardText]}>{item.title}</Text>
          </TouchableOpacity>
          <AppIcons.icArrowRightBlack />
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
      <View style={[styles.bodyContainer]}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={[styles.cardText]}>Change Theme</Text>
          <Switch
            trackColor={{false: AppColors.secondary, true: AppColors.secondary}}
            thumbColor={isEnabled ? AppColors.white : AppColors.black}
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
    backgroundColor: AppColors.white,
    padding: 24,
  },
  bodyContainer: {
    backgroundColor: AppColors.lightBlue,
    borderRadius: 10,
    marginTop: 10,
    paddingVertical: 20,
    paddingHorizontal: 15,
    elevation: 3,
  },
  cardText: {
    fontSize: 15,
    fontWeight: '800',
    color: AppColors.black,
  },
});
export default Settings;
