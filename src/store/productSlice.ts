import { StateCreator } from "zustand";
import Product from "../types/Product";

export type ProductSlice = {
    products: Product[];
    addProduct: (product: Product) => void;
    removeProduct: (id: number) => void;
    updateProduct: (id: number, product: Product) => void;
}

export const createProductSlice: StateCreator<ProductSlice, [], [], ProductSlice> = (set) => ({
    products: [],
    addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
    removeProduct: (id) => set((state) => ({ products: state.products.filter((product) => product.id !== id) })),
    updateProduct: (id, product) => set((state) => ({ products: state.products.map((p) => (p.id === id ? product : p)) })),
})