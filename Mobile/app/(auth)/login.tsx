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

const login = () => {
  const emailRef = useRef("")
  const passwordRef = useRef("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const {signIn} = useAuth()

  const handleSubmit = async () => {
    if (!emailRef.current || !passwordRef.current ) {
      Alert.alert("Sign Up", "Please fill all the fields")
      return;
    }

    try {
      setIsLoading(true)
      await signIn(emailRef.current, passwordRef.current)

    } catch (error: any) {
      Alert.alert("Login Error ", error.message)
      console.log("login error", error);

    } finally {
      setIsLoading(false)
    }
  }

  

  return (
    <ScreenWrapper showPattern={true}>
      <View style={styles.header}>
        <BackButton />
        <Typo size={18} color={colors.white}>Forgot your password?</Typo>
      </View>

      <View style={styles.inner}>
        <ScrollView>
          <Typo size={25} fontweight={"bold"}>Welcome Back</Typo>
          <Typo style={{ marginBottom: 20 }} color={colors.neutral500}>We are happy to see you?</Typo>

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
            <Typo fontweight={"bold"} size={18}>  Login</Typo>
          </Button>

          <Typo style={styles.desc}>
            Don't have an account?
            <Pressable onPress={() => router.push("/(auth)/register")}>
              <Typo fontweight={"bold"} style={styles.link}>Signup</Typo>
            </Pressable>
          </Typo>
        </ScrollView>
      </View>
    </ScreenWrapper>
  )
}

export default login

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