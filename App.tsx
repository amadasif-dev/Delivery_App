import React, {useEffect} from 'react';
import StackNavigation from './src/mainNavigation/StackNavigation';
import {NavigationContainer} from '@react-navigation/native';
import CreateDB from './src/database/tables/CreateDB';

const App = () => {
  useEffect(() => {
    CreateDB();
  }, []);
  return (
    <NavigationContainer>
      <StackNavigation />
    </NavigationContainer>
  );
};

export default App;
