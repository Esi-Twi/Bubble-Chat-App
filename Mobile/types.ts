import { Router } from "expo-router";
import { ReactNode } from "react";
import {
    TextInput,
    TextInputProps,
    TextProps,
    TextStyle,
    TouchableOpacityProps,
    ViewStyle
} from "react-native";


export type ScreenWrapperProps = {
    style?: ViewStyle,
    children: React.ReactNode,
    isModal?: boolean,
    showPattern?: boolean,
    bgOpacity?: number
}


export type TypeProps = {
    size?: number;
    color?: string;
    fontweight?: TextStyle["fontWeight"];
    children: any | null;
    style?: TextStyle;
    textProps?: TextProps;
}

export type ButtonProps = {
    style?: ViewStyle;
    onPress?: () => void;
    loading?: boolean;
    children: React.ReactNode;
}

export type ActivityIndicatorProps = {
    size?: number | "small" | "large" | undefined;
    color?: string
}

export type BackButtonProps = {
    style?: ViewStyle;
    color?: string;
    iconSize?: number;
}

export type InputProps = {
    icon?: React.ReactNode;
    containerStyle?: ViewStyle;
    // inputStyle?: TextStyle | undefined;
    inputStyle?: ViewStyle | undefined;
    // inputRef?: any;
    inputRef?: React.RefObject<TextInput>;
}

export type UserProps = {
    email: string;
    name: string;
    avatar?: string | null;
    id?: string;
    // add any additional fields from the token payload as needed
}

export interface DecodedTokenProps {
    user: UserProps; 
    type: number; 
    iat: number;
}

export type AuthContextProps = {
    token: string | null;
    user: UserProps | null;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (
        email: string,
        password: string,
        name: string,
        avatar?: string
    ) => Promise<void>;
    signOut: () => Promise<void>;
    updateToken: (token: string) => Promise<void>;
}

export interface DecodedTokenProps {
    user: UserProps; 
    exp: number; 
    iat: number;
}


