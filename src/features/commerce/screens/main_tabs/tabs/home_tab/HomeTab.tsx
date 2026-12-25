import {Image, ScrollView, StyleSheet, View} from "react-native";
import SearchBarAndCardRow from "./components/SearchBarAndCardRow.tsx";
import BannerSection from "./components/BannerSection.tsx";
import CategoriesSection from "./components/CategoriesSection.tsx";
import ProductsSection from "./components/ProductsSection.tsx";
export let myBlue='#004182'
export default function HomeTab() {
    return (
    <ScrollView>
        <View style={styles.containerScreen}>
            <Image style={{marginStart:5}} source={require("@assets/icons/route_logo.png")}/>
            <SearchBarAndCardRow/>
            <BannerSection/>
            <CategoriesSection/>
            <ProductsSection/>
        </View>
    </ScrollView>
    )
}
const styles = StyleSheet.create({
    containerScreen: {
        height: "100%",
        // padding: 16,
    }
})