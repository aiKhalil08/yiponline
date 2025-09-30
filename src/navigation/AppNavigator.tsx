import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../screens/Home';
import AddProduct from '../screens/ProductForm';
import CustomText from '../components/CustomText';
import ScreenHeader from '../components/layout/ScreenHeader';

export type AppStackParamList = {
    Home: undefined;
    ProductForm: undefined | { productId: number };
}

const AppStack = createNativeStackNavigator<AppStackParamList>()

export default function AppNavigator() {
    return (
        <AppStack.Navigator
            initialRouteName='Home'
            screenOptions={{
                header: ScreenHeader
            }}
        >
            <AppStack.Screen name="Home" component={Home} />
            <AppStack.Screen
                name="ProductForm"
                component={AddProduct}
                options={(props) => ({
                    title: props.route.params?.productId ? "Edit Product" : "Add Product",
                })}
            />
        </AppStack.Navigator>
    )
}

const styles = StyleSheet.create({})