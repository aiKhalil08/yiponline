import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import CustomText from '../CustomText'
import { DollarSign } from 'lucide-react-native'
import ErrorAlert from '../ErrorAlert'

export default function PriceInput({ label, placeholder, value, onChangeText, error }: { label: string, placeholder: string, value: string, onChangeText: (text: string) => void, error?: string }) {
    return (
        <View>
            <CustomText className='text-sm !font-jakarta-medium text-gray-700 mb-2'>{label}</CustomText>
            <View>
                <View className='absolute left-3 top-1/2 -translate-y-1/2'>
                    <DollarSign size={20} color={"#9ca3af"}/>
                </View>
                <TextInput
                    keyboardType='numeric'
                    placeholder={placeholder}
                    placeholderTextColor={"#d1d5db"}
                    className='pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl !font-jakarta-regular'
                    value={value}
                    onChangeText={onChangeText}
                />
            </View>
            {error && <View className='mt-2'><ErrorAlert error={error} /></View>}
        </View>
    )
}

const styles = StyleSheet.create({})