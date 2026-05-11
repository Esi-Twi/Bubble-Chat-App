import { Image, StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { colors } from '@/constants/themes'
import Animated, { FadeInDown } from "react-native-reanimated"
import { router } from 'expo-router'

const SplashScreen = () => {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/(auth)/welcome")
    }, 1500);
  }, [])

  return (
    <View style={styles.container}>
      <Animated.Image 
        style={styles.logo} 
        source={require("../assets/images/logo.png")} 
        entering={FadeInDown.duration(700)}
        resizeMode={"contain"}
      />
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    height: "100%",
    backgroundColor: colors.neutral900
  }, 
  logo: {
    width: 150,
    height: 150, 

  }
})