import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHeaderHeight } from '@react-navigation/elements';

export default function ScreenContent({ children }: { children: React.ReactNode }) {
    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight()

    const paddingBottom = Platform.OS === "android" ? insets.bottom + 8 : insets.bottom;

    return (
        <View className='flex-1 p-4' style={{ paddingBottom }}>
            <KeyboardAvoidingView
                className='flex-1'
                behavior={"padding"}
                keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 10}
            >
                {children}
            </KeyboardAvoidingView>
        </View>
    )
}

const styles = StyleSheet.create({})