import {StyleSheet} from "react-native";
import {appColors} from "./appColors.ts";

export const appTextStyles
    = StyleSheet.create({
    darkBlueMedium18: {
        fontSize: 18, color: appColors.darkBlue,
        fontWeight: 'medium'
    },
    darkBlueNormal12: {
        fontSize: 12, color: appColors.darkBlue,
        fontWeight: 'normal'
    },
    darkBlueNormal14: {
        fontSize: 14, color: appColors.darkBlue,
        fontWeight: 'normal'
    },



 whiteSemiBold24: {
        fontSize: 24, color: appColors.white,
        fontWeight: 'semibold'
    },
    whiteLight16: {
        fontSize: 16, color: appColors.white,
        fontWeight: 'light'
    },
    whiteMedium18: {
        fontSize: 18, color: appColors.white,
        fontWeight: 'medium'
    },
    whiteNormal18: {
        fontSize: 18, color: appColors.white,
        fontWeight: 'normal'
    },
 redNormal12: {
        fontSize: 12, color: appColors.red,
        fontWeight: 'normal'
    },
 blueSemiBold20: {
        fontSize: 20, color: appColors.blue,
        fontWeight: 'semibold'
    },


})