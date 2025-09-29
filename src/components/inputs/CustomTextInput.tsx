import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import CustomText from '../CustomText'
import ErrorAlert from '../ErrorAlert'

export default function CustomTextInput({ label, placeholder, value, onChangeText, error }: { label: string, placeholder: string, value: string, onChangeText: (text: string) => void, error?: string }) {
    return (
        <View>
            <CustomText className='text-sm font-medium text-gray-700 mb-2'>{label}</CustomText>
            <TextInput placeholder={placeholder} className='w-full px-4 py-3 border border-gray-300 rounded-xl' value={value} onChangeText={onChangeText} />
            {error && <View className='mt-2'><ErrorAlert error={error} /></View>}
        </View>
    )
}

const styles = StyleSheet.create({})