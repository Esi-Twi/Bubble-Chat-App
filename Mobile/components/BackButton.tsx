import { StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Typo from './Typo'
import { colors } from '@/constants/themes'
import { BackButtonProps } from '@/types'
import { useRouter } from 'expo-router'
import {Ionicons} from "@expo/vector-icons"

const BackButton = ({
    style, 
    iconSize=26, 
    color=colors.white
}: BackButtonProps) => {
    const router = useRouter()

  return (
    <TouchableOpacity
        onPress={() => router.back()}>
        <Ionicons name="chevron-back" color={colors.white} size={iconSize} />
    </TouchableOpacity>
  )
}

export default BackButton

const styles = StyleSheet.create({})