import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from './CustomText'
import LinearGradient from 'react-native-linear-gradient';

export default function CustomButton({ onPress, title, icon, disabled }: { onPress: () => void, title: string, icon?: React.ReactNode, disabled?: boolean }) {
    return (
        <LinearGradient
            colors={['#9333ea', '#db2777']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
                width: '100%',
                borderRadius: 12,
            }}
        >
            <Pressable onPress={onPress} className='w-full flex-row py-4 rounded-xl items-center justify-center gap-2' disabled={disabled}>
                {icon}
                <CustomText className='text-white !font-jakarta-semibold'>{title}</CustomText>
            </Pressable>
        </LinearGradient>
    )
}

const styles = StyleSheet.create({})