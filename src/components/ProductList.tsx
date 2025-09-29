import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ProductCard from './ProductCard';
import Product from '../types/Product';

export default function ProductList({ products, onEdit }: { products: Product[], onEdit: (product: Product) => void }) {
    return (
        <View className='gap-4'>
            {
                products.map((product) => (
                    <ProductCard key={product.id} product={product} onEdit={onEdit} />
                ))
            }
        </View>
    )
}

const styles = StyleSheet.create({})