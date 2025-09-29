import { Asset } from "react-native-image-picker";

export default interface Product {
    id: number;
    name: string;
    price: number;
    photo?: Asset
}