import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function ScreenContent({ children }: { children: React.ReactNode }) {
    const insets = useSafeAreaInsets();
    return (
        <View className='flex-1 p-4 bg-white' style={{ paddingBottom: insets.bottom }}>
            {children}
        </View>
    )
}

const styles = StyleSheet.create({})