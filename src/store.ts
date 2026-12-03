
import { configureStore } from "@reduxjs/toolkit";
import productReducer from './productsSlice'
import cartItemReducer from './cartSlice'


export const store = configureStore({
    reducer: {
        products: productReducer,
        cart: cartItemReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;