import { Dimensions, ImageBackground, Platform, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScreenWrapperProps } from '@/types'
import { colors } from '@/constants/themes'

const { height } = Dimensions.get("window")

const ScreenWrapper = ({
    style,
    children,
    showPattern = false,
    isModal = false,
    bgOpacity = 1
}: ScreenWrapperProps) => {
    let paddingTop = Platform.OS == "ios" ? height * 0.02 : 15
    let paddingBottom = 0;

    if (isModal) {
        paddingTop = Platform.OS == "ios" ? height * 0.02 : 15
        paddingBottom = height * 0.02;
    }

    return (
        <ImageBackground
            resizeMode={"cover"}
            style={{
                flex: 1,
                backgroundColor: isModal ? colors.white : colors.neutral100
            }}
            imageStyle={[{ opacity: showPattern ? bgOpacity : 0 }, styles.imageStyle]}
            source={require("../assets/images/whatsapp-bg.jpg")}
        >
            <View style={[{ paddingTop, paddingBottom, flex: 1 }, style]}>
                <StatusBar barStyle={"light-content"} backgroundColor={"transparent"} />
                {children}
            </View>

        </ImageBackground>
    )
}

export default ScreenWrapper

const styles = StyleSheet.create({
    imageStyle: {
        width: '100%',
        height: '100%',
    }
})