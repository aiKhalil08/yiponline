import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from './CustomText';
import Product from '../types/Product';
import { Edit3, Trash2 } from 'lucide-react-native';
import useAppStore from '../store/appStore';

export default function ProductCard({ product, onEdit }: { product: Product, onEdit: (product: Product) => void }) {
    const removeProduct = useAppStore((state) => state.removeProduct);

    const handleDelete = () => {
        removeProduct(product.id);
    }

    const handleEdit = () => {
        onEdit(product);
    }

    return (
        <View className='p-4 flex-row gap-4 items-center border border-gray-200 rounded-2xl'>
            {
                product.photo && (
                    <Image source={{ uri: product.photo.uri }} className='w-20 h-20 rounded-xl' resizeMode='cover' />
                )
            }
            <View className='flex-1 gap-2'>
                <CustomText>{product.name}</CustomText>
                <CustomText>{product.price}</CustomText>
            </View>
            <View className='flex-row gap-4'>
                <Pressable onPress={handleEdit}>
                    <Edit3 />
                </Pressable>
                <Pressable onPress={handleDelete}>
                    <Trash2 color='red' />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({})