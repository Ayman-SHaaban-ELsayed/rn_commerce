import {Image, StyleSheet, TextInput, View} from "react-native";
export let myBlue='#004182'

export default function SearchBarAndCardRow() {
    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Image
                    source={require('@assets/icons/searchIcon.png')}
                    style={{tintColor: myBlue}}
                />

                <TextInput style={styles.textInput} placeholder={'What do you search for?'} placeholderTextColor={myBlue}/>

            </View>

            <Image
                source={require('@assets/icons/shopping_cart.png')}
                style={{tintColor: myBlue}}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        marginTop: 20,
        alignItems: "center",
    marginStart:5 , marginEnd:5 // backgroundColor: myBlue
    }, searchContainer: {
        borderColor: myBlue,
        borderWidth: 1,
        flexDirection: "row",
        flex: 1,
        borderRadius: 24,
        alignItems: "center",
        paddingHorizontal: 24,
        paddingVertical: 8,
        marginEnd:8
    },
    textInput: {
        flex: 1
    }
})