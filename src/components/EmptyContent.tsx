import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Package } from 'lucide-react-native'
import CustomText from './CustomText'

export default function EmptyContent({ title, subtitle }: { title: string, subtitle?: string }) {
    return (
        <View className='flex-1 items-center justify-center'>
            <Package width={80} height={80} />
            <CustomText className='text-center mt-4 text-lg !font-jakarta-medium'>{title}</CustomText>
            {
                subtitle && (
                    <CustomText className='text-center mt-2 text-sm'>{subtitle}</CustomText>
                )
            }
        </View>
    )
}

const styles = StyleSheet.create({})