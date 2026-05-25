import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type {Product} from "../types/product.ts";

export interface CartState extends Product{

}

const initialState: CartState[] = [
    {
        id: 0,
        name: "Milk",
        price: 100,
        description: "Very very nice"
    }
]

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            state.push(action.payload);
        },
        deleteProduct: (state, action: PayloadAction<number>) => {
            state.filter(product => product.id !== action.payload);
        }
    }
})

export const {addProduct, deleteProduct } = cartSlice.actions

export default cartSlice.reducer