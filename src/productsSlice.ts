import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import type { Product, ProductResponse } from './types'


type ProductState = {
    items: Product[],
    total: number
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
}

type FetchProductsArgs = {
    limit: number,
    skip: number,
    query: string
}

const initialState: ProductState = {
    items: [],
    total: 0,
    status: 'idle'
}

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async ({ limit, skip, query }: FetchProductsArgs): Promise<{ products: Product[], total: number }> => {
        const url = query
            ? `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
            : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error('Не удалось загрузить');
        }
        const data: ProductResponse = await response.json()
        return { products: data.products, total: data.total }
    }
)

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = 'loading'
        })
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = 'succeeded';
            state.items = action.payload.products;
            state.total = action.payload.total
        })
        builder.addCase(fetchProducts.rejected, (state) => {
            state.status = 'failed'
        })
    }

})

export default productSlice.reducer