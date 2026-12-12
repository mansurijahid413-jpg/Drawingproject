
import React from 'react';

import {
  StatusBar,
  useColorScheme,
} from 'react-native';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import DrawingScreen from './src/features/drawing/screens/DrawingScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#171717' : '#F2F2F2'}
      />

      <DrawingScreen />

    </SafeAreaProvider>
  );
}

export default App;
