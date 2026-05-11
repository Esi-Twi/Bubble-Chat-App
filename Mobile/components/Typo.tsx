import { StyleSheet, Text, TextStyle } from 'react-native'
import React from 'react'
import { colors } from '@/constants/themes'
import { TypeProps } from '@/types'
import { verticalscale } from '@/utils/styling'
import {useFonts} from "expo-font"



const Typo = ({
    size = 16,
    color = colors.text,
    fontweight = "400",
    children,
    style,
    textProps = {}
}: TypeProps) => {
    
    useFonts({
        "spacemono": require("../assets/fonts/SpaceMono-Regular.ttf")
    })

    const textStyle: TextStyle = {
        fontSize: verticalscale(size),
        color,
        fontWeight: fontweight, 
        // fontFamily: "spacemono"
    }

    return (
        <Text style={[textStyle, style]} {...textProps}>
            {children}
        </Text>
    )
}

export default Typo

const styles = StyleSheet.create({})