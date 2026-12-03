import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from './types'

type CartState = {
    items: CartItem[];

};

const initialState: CartState = {
    items: [],

}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const existing = state.items.find(item => item.product.id === action.payload.id)
            if (existing) {
                existing.quantity += 1
            }
            else state.items.push({ product: action.payload, quantity: 1 })
        },
        removeFromCart: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.product.id !== action.payload)
        },
        addQuantity: (state, action: PayloadAction<number>) => {
            const existing = state.items.find(item => item.product.id === action.payload)
            if (existing) {
                existing.quantity += 1
            }
        },
        removeQuantity: (state, action: PayloadAction<number>) => {
            const existing = state.items.find(item => item.product.id === action.payload)
            if (existing && existing.quantity > 1) {
                existing.quantity -= 1
            }
        }
    }

})

export const { addToCart, removeFromCart, addQuantity, removeQuantity } = cartSlice.actions
export default cartSlice.reducer