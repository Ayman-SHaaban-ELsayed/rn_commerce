import {Image, StyleSheet, useWindowDimensions, View} from "react-native";
import {Carousel} from "react-native-reanimated-carousel";

//https://www.npmjs.com/package/react-native-reanimated-carousel
//https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started
/*
الاوامر:
Expo:
npx expo install react-native-reanimated-carousel react-native-reanimated react-native-worklets react-native-gesture-handler
أو
CLI:
yarn add react-native-reanimated-carousel react-native-reanimated react-native-worklets react-native-gesture-handler
ولو مش مثبت yarn استخدم:
npm install react-native-reanimated-carousel react-native-reanimated react-native-worklets react-native-gesture-handler
 */
//todo React Native Community CLI:
/*
When using React Native Community CLI, you also need to manually add the
react-native-worklets/plugin plugin to your:
 babel.config.js.

  module.exports = {
    presets: [
      ... // don't add it here :)
    ],
    plugins: [
      ...
      'react-native-worklets/plugin',
    ],
  };
 */
export default function BannerSection() {
    const {width} = useWindowDimensions();
    //const { height } = useWindowDimensions();
    const data = [
        require('@assets/images/banner-1.png'),
        require('@assets/images/banner-2.png'),
        require('@assets/images/banner-3.png'),


    ];
    return (
        <View style={styles.container}>
            <Carousel
                style={{width, height: 200 }}
                data={data}
                renderItem={({item}) => (
                    <Image style={{width: '95%', marginHorizontal: 8}}
                           resizeMode="contain"
                           source={item}/>
                    // <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                    //     <Image>{item}</Image>
                    // </View>
                )}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 16,
    }
})