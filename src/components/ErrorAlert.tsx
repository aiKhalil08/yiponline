import { View } from 'react-native'
import React from 'react'
import CustomText from './CustomText'
import { AlertTriangle } from 'lucide-react-native'

export default function ErrorAlert({error}: {error: string}) {
    return (
        <View className='w-full p-2 flex-row gap-1 items-center rounded-lg border border-red-500 bg-red-100'>
            <AlertTriangle width={20} height={20} color='#FA4D5E' />
            <CustomText className='!font-jakarta-semibold !text-gray-80 tracking-tighter text-sm flex-1'>
                {error}
            </CustomText>
        </View>
    )
}