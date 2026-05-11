import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Typo from '@/components/Typo'
import ScreenWrapper from '@/components/ScreenWrapper'
import { colors } from '@/constants/themes'
import { useAuth } from '@/contexts/auth.context'

const home = () => {
  const {user} = useAuth()

  console.log(user);
  
  return (
    <ScreenWrapper showPattern={true}>
      <Typo color={colors.white}>home</Typo>
    </ScreenWrapper>
  )
}

export default home

const styles = StyleSheet.create({})