import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ProductCard from './ProductCard';
import Product from '../../types/Product';
import CustomText from '../CustomText';

export default function ProductList({ products, onEdit }: { products: Product[], onEdit: (product: Product) => void }) {
    return (
        <View className='flex-1'>
            <View className='mb-4'>
                <CustomText className='text-purple-600 !font-jakarta-semibold'>
                    {products.length} out of 5 products added
                </CustomText>
            </View>
            <ScrollView
                contentContainerStyle={{
                    gap: 16,
                }}
                showsVerticalScrollIndicator={false}
            >
                {
                    products.map((product) => (
                        <ProductCard key={product.id} product={product} onEdit={onEdit} />
                    ))
                }
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({})