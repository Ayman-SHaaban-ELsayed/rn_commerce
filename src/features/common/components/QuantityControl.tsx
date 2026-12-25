import {Image, Pressable, Text, View} from "react-native";
import {appColors} from "@/core/appColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";

type QuantityControlProps = {
    count: number
    onIncrease: () => void
    onDecrease: () => void
    loading?: boolean
}

export function QuantityControl({count, onIncrease, onDecrease}: QuantityControlProps) {
    return (
        <View style={{
            flexDirection: 'row',
            backgroundColor: appColors.blue,
            borderRadius: 20,
            paddingHorizontal: 5,
            paddingVertical:8

        }}>
            <Pressable onPress={onDecrease}>
                <Image source={require("@assets/icons/ic_minus_circle.png")}/>
            </Pressable>
            <View style={{width: 8}}/>
            <Text style={appTextStyles.whiteLight16}>{count}</Text>
            <View style={{width: 8}}/>

            <Pressable onPress={onIncrease}>
                <Image source={require("@assets/icons/ic_plus_circle.png")}/>
            </Pressable>


        </View>);
}