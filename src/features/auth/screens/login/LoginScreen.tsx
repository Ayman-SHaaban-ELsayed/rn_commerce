import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
// import {useState} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {appColors} from "../../../../core/appColors.ts";
import {appTextStyles} from "../../../../core/AppTextStyles.ts";
import {useState} from "react";
import AppTextField from "@/components/AppTextField.tsx";
import {isValidEmail} from "@/features/common/validators/FormValidators.ts";
import {login} from "@/features/auth/api/authApis.ts";
import {useNavigation} from "@react-navigation/native";
import {NativeStackView} from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";

type LoginErrors = { email?: string, password?: string }
export default function LoginScreen() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [formErrors, setFormErrors] = useState<LoginErrors>({});
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation(NativeStackView);
    const validate = (): boolean => {
        let emailErrorMessage: string | undefined;
        let passwordErrorMessage: string | undefined;
        if (email.trim().length === 0) {
            emailErrorMessage = "email is required";
        } else if (!isValidEmail(email)) {
            emailErrorMessage = "please enter a valid email";
        }
        if (password.trim().length === 0) {
            passwordErrorMessage = "password is required";
        } else if (password.length < 6) {
            passwordErrorMessage = "pass is too short";
        }
        setFormErrors({email: emailErrorMessage, password: passwordErrorMessage});
        return emailErrorMessage === undefined && passwordErrorMessage === undefined;
    }
    const onLoginClicked = () => {
        if (!validate()) return
        setLoading(true);
        login(email, password).then((_) => {
            navigation.navigate("MainTabs");
        }).catch((err) => {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Get Api Message'
            })

            console.log(err);
        }).finally(() => {
            setLoading(false);
        })
    }


    return (
        <SafeAreaView style={styles.screenContainer}>
            <View style={{gap: 12}}>
                <Image style={styles.logo} source={require("@assets/icons/route_logo.png")}/>
                <View style={{height: '5%'}}/>
                <Text style={appTextStyles.whiteSemiBold24}>Welcome Back To Route</Text>
                <Text style={appTextStyles.whiteLight16}>Please sign in with your mail</Text>
                <View style={{height: 12}}/>

                <AppTextField
                    label={"Email"}
                    placeholder={"write your email "}
                    onChangeText={setEmail} value={email} error={formErrors.email}/>
                <AppTextField label={"Password"}
                              placeholder={"write your password "}
                              onChangeText={setPassword}
                              value={password}
                              isPassword={true}
                              error={formErrors.password}/>
                <Text style={[appTextStyles.whiteNormal18, {alignSelf: 'flex-end'}]}>Forgot Password</Text>
                <View style={{height: 12}}/>


                <Pressable style={{
                    backgroundColor: appColors.white,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingHorizontal: 20,
                    padding: 16,
                    borderRadius: 16,
                }} onPress={onLoginClicked}>
                    {loading ? (
                        <ActivityIndicator/>
                    ) : (
                        <Text style={appTextStyles.blueSemiBold20}>
                            Login
                        </Text>
                    )}

                </Pressable>
                <Pressable>
                    <Text style={appTextStyles.whiteNormal18}>Do not have account? SignUp</Text>

                </Pressable>
            </View>


        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    screenContainer: {
        padding: 16, backgroundColor: appColors.blue, flex: 1
    }, logo: {
        alignSelf: "center", tintColor: appColors.white,
    }
})
