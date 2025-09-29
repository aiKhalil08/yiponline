import { create } from "zustand";
import ProductSlice from "../types/ProductSlice";

const useAppStore = create<ProductSlice>((set) => ({
    products: [],
    addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
    removeProduct: (id) => set((state) => ({ products: state.products.filter((product) => product.id !== id) })),
    updateProduct: (id, product) => set((state) => ({ products: state.products.map((p) => (p.id === id ? product : p)) })),
}));

export default useAppStore;