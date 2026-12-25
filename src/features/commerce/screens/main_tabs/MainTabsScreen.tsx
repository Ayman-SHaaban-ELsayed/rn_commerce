import {useEffect} from "react";
import HomeTab from "./tabs/home_tab/HomeTab.tsx";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import CategoriesSection from "./tabs/home_tab/components/CategoriesSection.tsx";
import {Image, ImageSourcePropType, View} from "react-native";
import {appColors} from "../../../../core/appColors.ts";
import WishlistScreen from "@/features/wishlist/presentation/screens/WishlistScreen.tsx";
import {useAppDispatch} from "@/AppStore.ts";
import {getAuthToken} from "@/core/authToken.ts";
import {fetchWishlist} from "@/features/wishlist/presentation/slice/WishlistSlice.ts";

export default function MainTabsScreen() {
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (getAuthToken()) {
            dispatch(fetchWishlist());
        }
    }, [dispatch]);

    const Tab = createBottomTabNavigator();
    return (
        <Tab.Navigator screenOptions={{
            tabBarLabelVisibilityMode: "unlabeled",
            headerShown: false, tabBarStyle: {
                height: 60,
                backgroundColor: appColors.blue,
                paddingTop: '3%',borderTopLeftRadius: 16,borderTopRightRadius:16
            }

        }}>
            <Tab.Screen name="Home" component={HomeTab} options={{
                tabBarIcon:
                    ({focused}) =>
                    <TabIcon focused={focused}
                             imageSource={require('@assets/icons/home_icon_selected.png')}/>
            }}/>

            <Tab.Screen name="Categories" component={CategoriesSection} options={{
                tabBarIcon: ({focused}) =>
                    <TabIcon focused={focused} imageSource={require('@assets/icons/category_icon_selected.png')}/>

            }}/>

            <Tab.Screen name="WishList" component={WishlistScreen} options={{
                tabBarIcon: ({focused}) =>
                    <TabIcon focused={focused} imageSource={require('@assets/icons/favourite_selected.png')}/>

            }}/>

            <Tab.Screen name="Profile" component={HomeTab} options={{
                tabBarIcon: ({focused}) =>
                    <TabIcon focused={focused}
                             imageSource={require('@assets/icons/account_icon_not_selected.png')}/>

            }}/>


        </Tab.Navigator>
    );
}

function TabIcon({focused, imageSource}: { focused: boolean, imageSource: ImageSourcePropType }) {
    return (
        <View style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: focused ? appColors.white : appColors.blue,
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Image style={{tintColor: focused ? appColors.blue : appColors.white}} source={imageSource}/>
        </View>
    )
}