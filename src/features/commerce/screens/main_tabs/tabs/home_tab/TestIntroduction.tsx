import {Image, ScrollView, Text, View} from "react-native";

export default function TestIntroduction() {
    return (
        <ScrollView>


            <View style={{backgroundColor: '#14ff18', height: '500', justifyContent: 'center', alignItems: 'flex-end'}}>
                <Text style={{backgroundColor: "#1697ca", flex: .50}}>Home1</Text>
                <View style={{flexDirection: 'row-reverse', padding: 10}}>
                    <Text style={{backgroundColor: "#a9adaf", padding: 13}}>Home2</Text>
                    <Text style={{backgroundColor: "#9511e1", paddingTop: 18}}>Home3</Text>
                    <Text style={{backgroundColor: "#d09bef", margin: 13}}>Home4</Text>
                </View>
            </View>
            <View style={{backgroundColor: 'blue', borderRadius: 16, justifyContent: 'center', height: '20'}}>
                <Text style={{color: 'white', textAlign: 'center', height: '50', textAlignVertical: 'center'}}>Home
                    label</Text>
            </View>
            <View
                style={{backgroundColor: '#14ff18', height: '500', justifyContent: 'center', alignItems: 'flex-start'}}>
                <Text style={{backgroundColor: "#1697ca", flex: .50}}>Home1</Text>
                <View style={{flexDirection: 'row-reverse', padding: 10}}>
                    <Text style={{backgroundColor: "#a9adaf", padding: 13}}>Home2</Text>
                    <Text style={{backgroundColor: "#9511e1", paddingTop: 18}}>Home3</Text>
                    <Text style={{backgroundColor: "#d09bef", margin: 13}}>Home4</Text>
                </View>
            </View>
            <View style={{backgroundColor: '#14ff18', height: '500', justifyContent: 'center', alignItems: 'flex-end'}}>
                <Text style={{backgroundColor: "#1697ca", flex: .50}}>Home1</Text>
                <View style={{flexDirection: 'row-reverse', padding: 10}}>
                    <Text style={{backgroundColor: "#a9adaf", padding: 13}}>Home2</Text>
                    <Text style={{backgroundColor: "#9511e1", paddingTop: 18}}>Home3</Text>
                    <Text style={{backgroundColor: "#d09bef", margin: 13}}>Home4</Text>
                </View>
            </View>
            <View style={{flexDirection: 'row'}}>
                <View style={{
                    height: '250',
                    width: '50%',
                }}>

                    <Image
                        source={require('@assets/523b51bc-3064-42a4-8005-643c0a3d0c81.png')}
                        style={{
                            width: '100%',
                            height: '100%',
                        }}
                        //resizeMode="contain"
                    />

                </View>

                <View style={{

                    height: '250',
                    width: '50%',
                }}>

                    <Image
                        source={require('@assets/b10edc34-27f1-4df4-a44e-12272e79f047.png')}
                        style={{
                            width: '100%',
                            height: '100%',
                        }}
                        // resizeMode="contain"
                    />

                </View>

            </View>

            <View
                style={{backgroundColor: '#14ff18', height: '500', justifyContent: 'center', alignItems: 'flex-start'}}>
                <Text style={{backgroundColor: "#1697ca", flex: .50}}>Home1</Text>
                <View style={{flexDirection: 'row-reverse', padding: 10}}>
                    <Text style={{backgroundColor: "#a9adaf", padding: 13}}>Home2</Text>
                    <Text style={{backgroundColor: "#9511e1", paddingTop: 18}}>Home3</Text>
                    <Text style={{backgroundColor: "#d09bef", margin: 13}}>Home4</Text>
                </View>
            </View>


        </ScrollView>
    )
}
