/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import "./global.css"
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import NotificationBar from "./src/components/NotificationBar";
import { useEffect } from "react";
import BootSplash from "react-native-bootsplash";

function App() {
  useEffect(() => {
    const hideBootSplash = async () => {
        await BootSplash.hide({ fade: true });
    };

    hideBootSplash();
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <NotificationBar />
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}


export default App;