import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ScreenContent from '../components/ScreenContent';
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
        .min(1, { message: "Please select your height unit" }),
});

type Data = z.infer<typeof schema>;

type ProductFormScreenProps = NativeStackScreenProps<
    AppStackParamList,
    "ProductForm"
>;

export default function ProductForm({ navigation, route }: ProductFormScreenProps) {
    const productId = route.params?.productId;

    const product = useAppStore((state) => state.products.find((product) => product.id === productId));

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
            price: parseInt(data.price),
        };

        if (data.photo) newProduct.photo = data.photo

        if (productId) {
            updateProduct(productId, newProduct);
        } else {
            addProduct(newProduct);
        }
        navigation.goBack();
    }

    return (
        <ScreenContent>
            <View className='flex-1 justify-between'>
                <View className='gap-6'>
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
                </View>
                <CustomButton
                    onPress={handleAddProduct}
                    title={`${productId ? "Update" : "Add"} Product`}
                />
            </View>
        </ScreenContent>
    );
}

const styles = StyleSheet.create({})