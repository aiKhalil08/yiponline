import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ScreenContent from '../components/layout/ScreenContent';
import CustomTextInput from '../components/inputs/CustomTextInput';

import { z } from 'zod'
import PriceInput from '../components/inputs/PriceInput';
import CustomButton from '../components/CustomButton';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../navigation/AppNavigator';
import useAppStore from '../store/appStore';
import { Asset } from 'react-native-image-picker';
import ImagePicker from '../components/inputs/ImagePicker';
import Product from '../types/Product';

const schema = z.object({
    name: z
        .string()
        .min(1, { message: "Please select your height unit" }),
    price: z
        .string()
        .min(1, { message: "Please select your height unit" })
        .regex(/^[0-9]+(\.[0-9]{2})?$/, { message: "Please enter a valid price" }),
});

type Data = z.infer<typeof schema>;

type ProductFormScreenProps = NativeStackScreenProps<
    AppStackParamList,
    "ProductForm"
>;

export default function ProductForm({ navigation, route }: ProductFormScreenProps) {
    const productId = route.params?.productId;

    const showNotification = useAppStore((state) => state.showNotification);
    const product = useAppStore((state) => state.products.find((product) => product.id === productId));
    const products = useAppStore((state) => state.products);

    const [data, setData] = useState<Data & { photo: Asset | null }>({
        name: product?.name || '',
        price: product?.price.toString() || '',
        photo: product?.photo || null
    });

    const [errors, setErrors] = useState<Partial<Data>>({
        name: '',
        price: '',
    });

    const addProduct = useAppStore((state) => state.addProduct);
    const updateProduct = useAppStore((state) => state.updateProduct);

    const handleChange = (field: keyof Data, value: string) => {
        setData({ ...data, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    const handleAddProduct = () => {
        const result = schema.safeParse(data);

        if (!result.success) {
            setErrors(result.error.issues.reduce((acc, issue) => {
                acc[issue.path[0] as keyof Data] = issue.message;
                return acc;
            }, {} as Partial<Data>));
            return;
        }

        const newProduct: Product = {
            id: new Date().getTime(),
            name: data.name,
            price: parseFloat(data.price),
        };

        if (data.photo) newProduct.photo = data.photo

        if (productId) {
            updateProduct(productId, newProduct);
            showNotification("Product updated successfully");
        } else {
            addProduct(newProduct);
            if (products.length === 4) {
                showNotification("Product limit reached! This is your 5th product.", true);
            } else {
                showNotification("Product added successfully");
            }
        }
        navigation.goBack();
    }

    return (
        <ScreenContent>
            <View className='flex-1 justify-between gap-6'>
                <ScrollView contentContainerStyle={{ gap: 24 }} showsVerticalScrollIndicator={false}>
                    <ImagePicker
                        label="Product Photo"
                        image={data.photo}
                        onChangeImage={(image) => setData({ ...data, photo: image })}
                    />
                    <CustomTextInput
                        label="Product Name"
                        placeholder="e.g., Wireless Headphones"
                        value={data.name}
                        onChangeText={(text) => handleChange("name", text)}
                        error={errors.name}
                    />
                    <PriceInput
                        label="Product Price"
                        placeholder="Enter price"
                        value={data.price}
                        onChangeText={(text) => handleChange("price", text)}
                        error={errors.price}
                    />
                </ScrollView>
                <CustomButton
                    onPress={handleAddProduct}
                    title={`${productId ? "Update" : "Add"} Product`}
                />
            </View>
        </ScreenContent>
    );
}

const styles = StyleSheet.create({})