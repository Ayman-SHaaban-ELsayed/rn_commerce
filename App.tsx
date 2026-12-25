/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StatusBar, useColorScheme} from 'react-native';
import {
    SafeAreaProvider, SafeAreaView,
} from 'react-native-safe-area-context';
// import TestIntroduction from "./src/screens/main_tabs/tabs/home_tab/TestIntroduction.tsx";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {RootNavigation} from "./src/features/commerce/screens/navigation/RootNavigation.tsx";
 import {NavigationContainer} from "@react-navigation/native";
import {Provider} from "react-redux";
import Toast from "react-native-toast-message";
import {appStore} from "@/AppStore.ts";

function App() {
    const isDarkMode = useColorScheme() === 'dark';
    return (
        <Provider store={appStore}>
        <GestureHandlerRootView >
            <SafeAreaProvider>
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}/>
            <AppContent/>
        </SafeAreaProvider>

        </GestureHandlerRootView>
        </Provider>);
}

function AppContent() {
    console.log('ww')

    return (
        //
        <>
            <NavigationContainer>
                <SafeAreaView  style={{flex: 1}}>
                    {/*<MainTabsScreen/>*/}
                    <RootNavigation/>
                    {/*<TestIntroduction/>*/}
                </SafeAreaView>
                <Toast/>
            </NavigationContainer>

            <Toast/>
        </>



    );
}


export default App;
// image
// textInput                       => textField
// Button
// View                            => column - row - stack - container
// Text
// flatList
// singleChildScrollView           => ScrollView
// SafeAreaView                    => SafeArea
// Pressable - TouchableOpacity    => GestureDetector - Inkwell