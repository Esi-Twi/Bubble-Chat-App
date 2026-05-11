import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { InputProps } from '@/types'
import { Ionicons } from '@expo/vector-icons'
import { colors } from '@/constants/themes'

const Input = ({
  icon,
  containerStyle,
  inputStyle,
  inputRef,
  ...textInputProps
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.inputContainer,
        containerStyle,
        isFocused && styles.primaryBorder,
      ]}
    >
      <Ionicons name={icon} size={22} />

      <TextInput
        style={[styles.input, inputStyle]}
        placeholderTextColor={colors.neutral500}
        ref={inputRef}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...textInputProps}
      />
    </View>
  );
};


export default Input

const styles = StyleSheet.create({
    inputContainer: {
        display: "flex", 
        alignItems: "center", 
        flexDirection: "row", 
        gap: 10, 
        backgroundColor: colors.neutral200, 
        paddingVertical: 14, 
        paddingHorizontal: 20, 
        borderRadius: 26, 
        borderWidth: 1, 
        borderColor: colors.white, 
    }, 
    input: {
        width: "100%", 
        height: "100%", 
        fontSize: 16, 
        outlineColor: colors.neutral200
    }, 
    primaryBorder: {
        borderColor: colors.primary, 
    }
})