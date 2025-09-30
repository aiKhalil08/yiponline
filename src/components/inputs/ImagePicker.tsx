import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import CustomText from '../CustomText'
import { ImagePlus } from 'lucide-react-native'
import { launchImageLibrary, Asset } from "react-native-image-picker";
import checkPermission from '../../utils/checkPermission';

export default function ImagePicker({ label, image, onChangeImage }: { label: string, image: Asset | null, onChangeImage: (image: Asset) => void }) {

    const handleChooseFromLibrary = async () => {
        console.log("choosing from library");
        const hasPermission = await checkPermission('gallery');
        if (!hasPermission) return;

        const result = await launchImageLibrary({ mediaType: "photo", quality: 0.8, selectionLimit: 1 });

        if (result.assets && result.assets.length > 0) {
            onChangeImage(result.assets[0]);
        }
    };

    return (
        <View>
            <CustomText className='text-sm !font-jakarta-medium text-gray-700 mb-2'>{label}</CustomText>
            <Pressable
                onPress={handleChooseFromLibrary}
                className='h-48 border border-dashed rounded-2xl border-gray-300 bg-gray-50'
            >
                {
                    image ? (
                        <Image source={{ uri: image.uri }} className='h-full w-full rounded-2xl' />
                    ) : (
                        <View className='flex-1 items-center justify-center'>
                            <ImagePlus size={48} color={"#9ca3af"} />
                            <CustomText className='text-sm text-gray-500 mt-2'>Tap to upload photo</CustomText>
                        </View>
                    )
                }
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({})