import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { Children } from 'react'
import { colors } from '@/constants/themes'
import { ButtonProps } from '@/types'
import Typo from './Typo'
import Loading from './Loading'

const Button = ({
    children, 
    style, 
    onPress, 
    loading=false, 
}: ButtonProps) => {
    if(loading) {
        return (
            <View style={style}>
                <Loading />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={[styles.button, style]} onPress={onPress} >
                {children}
            </TouchableOpacity>
        </View>
    )
}

export default Button

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 10, 
        paddingHorizontal: 100, 
        borderRadius: 25, 
        
    }, 
    container: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    }, 
   
})