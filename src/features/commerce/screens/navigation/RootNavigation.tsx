import {createNativeStackNavigator} from "@react-navigation/native-stack";
import MainTabsScreen from "../main_tabs/MainTabsScreen.tsx";
import LoginScreen from "../../../auth/screens/login/LoginScreen.tsx";

export type RootStackParams = {
    Login: undefined,
    MainTabs: undefined,

}

export function RootNavigation() {
    const Stack = createNativeStackNavigator<RootStackParams>( )

    return (
        <Stack.Navigator screenOptions={{headerShown:false}} initialRouteName={'Login'}>
            <Stack.Screen name='Login' component={LoginScreen}/>
            <Stack.Screen name='MainTabs' component={MainTabsScreen}/>
        </Stack.Navigator>
    )

}