import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/Shopping/productSlice"
import cartReducer from "../features/Shopping/cartSlice";

export let store = configureStore({
    reducer: {
        products: productReducer,
        cart: cartReducer,
    }
})