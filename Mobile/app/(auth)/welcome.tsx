import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import ScreenWrapper from '@/components/ScreenWrapper'
import Typo from '@/components/Typo'
import { colors } from '@/constants/themes'
import Button from '@/components/Button'
import { router } from 'expo-router'

const welcome = () => {
    return (
        <ScreenWrapper showPattern={true} >
            <View style={styles.container}>
                <Typo style={{marginTop: 30}} size={38} fontweight={"bold"} color={colors.white}>
                    Bubbly
                </Typo>

                <Image style={styles.image}
                    source={require("../../assets/images/study-2.png")} />

                <View>
                    <Typo 
                        size={34} 
                        fontweight={"bold"} 
                        color={colors.white} 
                        style={styles.desc}
                    >Stay Connected with your friends and family</Typo>
                    
                    <Button style={{backgroundColor: colors.white}}
                        onPress={() => router.push("/(auth)/register")}>
                        <Typo fontweight={"bold"}>Get Started</Typo>
                    </Button>
                </View>
            </View>
        </ScreenWrapper>
    )
}

export default welcome

const styles = StyleSheet.create({
    image: {
        width: 250,
        height: 250,
        borderRadius: "50%",
        marginTop: 80,
    }, 
    container: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center", 
    }, 
    desc: {
        textAlign: "left",
        marginTop: 100,  
        marginBottom: 40,
    }
})