import Product from "./Product";

export default interface ProductSlice {
    products: Product[];
    addProduct: (product: Product) => void;
    removeProduct: (id: number) => void;
    updateProduct: (id: number, product: Product) => void;
}