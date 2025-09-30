import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../navigation/AppNavigator';
import ScreenContent from '../components/layout/ScreenContent';
import useAppStore from '../store/appStore';
import ProductList from '../components/product/ProductList';
import { Package, Plus } from 'lucide-react-native';
import EmptyContent from '../components/EmptyContent';
import CustomButton from '../components/CustomButton';

type HomeScreenProps = NativeStackScreenProps<
    AppStackParamList,
    "Home"
>;

export default function Home({ navigation }: HomeScreenProps) {
    const products = useAppStore((state) => state.products);

    return (
        <ScreenContent>
            <View className='flex-1 justify-between'>
                {
                    products.length === 0 ? (
                        <EmptyContent
                            title="No products"
                            subtitle="Tap the + button to add your first product"
                        />
                    ) : (
                        <ProductList products={products} onEdit={(product) => navigation.navigate('ProductForm', { productId: product.id })} />
                    )
                }
                {
                    products.length < 5 &&
                    <CustomButton onPress={() => navigation.navigate('ProductForm')} title="Add Product" icon={<Plus size={20} color="white" />} />
                }
            </View>
        </ScreenContent>
    )
}

const styles = StyleSheet.create({})