import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors } from '@/constants/themes'
import { ActivityIndicatorProps } from '@/types'

const Loading = ({
    size="large", 
    color=colors.primary
}: ActivityIndicatorProps) => {
  return (
    <View>
      <ActivityIndicator size={size} color={color} />
    </View>
  )
}

export default Loading

const styles = StyleSheet.create({})