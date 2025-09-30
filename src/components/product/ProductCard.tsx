import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from '../CustomText';
import Product from '../../types/Product';
import { Edit3, Package, Trash2 } from 'lucide-react-native';
import useAppStore from '../../store/appStore';

export default function ProductCard({ product, onEdit }: { product: Product, onEdit: (product: Product) => void }) {
    const removeProduct = useAppStore((state) => state.removeProduct);
    const showNotification = useAppStore((state) => state.showNotification);

    const handleDelete = () => {
        removeProduct(product.id);
        showNotification("Product deleted successfully");
    }

    const handleEdit = () => {
        onEdit(product);
    }

    return (
        <View className='p-4 flex-row gap-4 items-center border border-gray-200 rounded-2xl bg-gray-50'>
            {
                product.photo ? (
                    <Image source={{ uri: product.photo.uri }} className='w-20 h-20 rounded-xl' resizeMode='cover' />
                ) : (
                    <View className='w-20 h-20 rounded-xl items-center justify-center bg-gray-200'>
                        <Package size={60} color='gray'/>
                    </View>
                )
            }
            <View className='flex-1 gap-2'>
                <CustomText className='text-lg !font-jakarta-semibold text-gray-800'>{product.name}</CustomText>
                <CustomText className='text-purple-600 !font-jakarta-bold'>${product.price}</CustomText>
            </View>
            <View className='flex-row gap-4'>
                <Pressable onPress={handleEdit}>
                    <Edit3 size={20} />
                </Pressable>
                <Pressable onPress={handleDelete}>
                    <Trash2 size={20} color='red' />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({})