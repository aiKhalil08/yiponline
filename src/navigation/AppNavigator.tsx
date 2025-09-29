import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../screens/Home';
import AddProduct from '../screens/ProductForm';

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
                
            }}
        >
            <AppStack.Screen name="Home" component={Home} />
            <AppStack.Screen name="ProductForm" options={{ title: 'Add Product' }} component={AddProduct} />
        </AppStack.Navigator>
    )
}

const styles = StyleSheet.create({})