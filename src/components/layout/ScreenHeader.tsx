import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackHeaderProps } from '@react-navigation/native-stack'
import CustomText from '../CustomText'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ArrowLeft } from 'lucide-react-native'

export default function ScreenHeader(props: NativeStackHeaderProps) {
    const insets = useSafeAreaInsets();
    
    const hasBackButton = props.navigation.getState().index > 0;
    const title = props.options.title || props.route.name;
    const isHome = props.route.name === "Home";

    return (
        <View style={{ paddingTop: insets.top }} className='flex-row items-center gap-2 px-4 pb-2 bg-white border-b border-b-gray-200'>
            {
                !isHome && hasBackButton && (
                    <Pressable onPress={() => props.navigation.goBack()}>
                        <ArrowLeft size={24} color="#000" />
                    </Pressable>
                )
            }
            {
                isHome && (
                    <Image
                        source={require('../../assets/home.gif')}
                        className='w-12 h-12'
                    />
                )
            }
            <CustomText className='text-[22px] !font-jakarta-semibold'>{title}</CustomText>
        </View>
    )
}

const styles = StyleSheet.create({})