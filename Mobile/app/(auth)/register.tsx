import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native'
import React, { useRef, useState } from 'react'
import ScreenWrapper from '@/components/ScreenWrapper'
import Typo from '@/components/Typo'
import { colors } from '@/constants/themes'
import BackButton from '@/components/BackButton'
import Input from '@/components/Input'
import Button from '@/components/Button'
import { useRouter } from 'expo-router'
import { useAuth } from '@/contexts/auth.context'


const register = () => {
    const nameRef = useRef("")
    const emailRef = useRef("")
    const passwordRef = useRef("")
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    const { signUp } = useAuth()

    const handleSubmit = async () => {
        if (!emailRef.current || !passwordRef.current || !nameRef.current) {
            Alert.alert("Sign Up", "Please fill all the fields")
            return;
        }

        try {
            setIsLoading(true)
            await signUp(emailRef.current, passwordRef.current, nameRef.current,"")
            
        } catch (error: any) {
            // Alert.alert("Registration Error ", error.message)
            alert(error.message)
            console.log("registration error", error);
            
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <ScreenWrapper showPattern={true}>
            <View style={styles.header}>
                <BackButton />
                <Typo size={18} color={colors.white}>Need some help?</Typo>
            </View>

            <View style={styles.inner}>
                <ScrollView>
                    <Typo size={25} fontweight={"bold"}>Getting Started</Typo>
                    <Typo style={{ marginBottom: 20 }} color={colors.neutral500}>Create and account to continue</Typo>

                    <Input
                        icon="person-outline"
                        placeholder={"Enter your name"}
                        onChangeText={(value: string) => {
                            nameRef.current = value
                        }}
                    />

                    <Input
                        icon="mail"
                        placeholder={"Enter your email"}
                        containerStyle={{ marginVertical: 15 }}
                        onChangeText={(value: string) => {
                            emailRef.current = value
                        }}
                    />

                    <Input
                        icon="key"
                        secureTextEntry
                        placeholder={"Enter your password"}
                        onChangeText={(value: string) => {
                            passwordRef.current = value
                        }}
                    />

                    <Button loading={isLoading} style={styles.button} onPress={handleSubmit}>
                        <Typo fontweight={"bold"} size={18}> Sign Up</Typo>
                    </Button>

                    <Typo style={styles.desc}>
                        Already have an account?
                        <Pressable onPress={() => router.push("/(auth)/login")}>
                            <Typo fontweight={"bold"} style={styles.link}>Login</Typo>
                        </Pressable>
                    </Typo>
                </ScrollView>
            </View>
        </ScreenWrapper>
    )
}

export default register

const styles = StyleSheet.create({
    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        paddingHorizontal: 10,
        marginBottom: 25,
    },
    inner: {
        backgroundColor: colors.white,
        width: "100%",
        flex: 1,
        borderTopRightRadius: 40,
        borderTopLeftRadius: 40,
        paddingHorizontal: 20,
        paddingTop: 30,
    },
    button: {
        marginHorizontal: 0,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 45
    },
    desc: {
        marginTop: 20,
        fontWeight: "bold",
        textAlign: "center"
    },
    link: {
        color: colors.primary,
        marginLeft: 5,
    }

})