import {createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProduct= createAsyncThunk('products/fetchProduct', async()=> {
    const res = await axios.get("https://fakestoreapi.com/products")
    // let data = res.data;
    return res.data
})
const productSlice = createSlice({
    name: "products",
    initialState:{
        item: [],
        status: 'idle',
    },
    extraReducers: (builder) => {
        builder.addCase(fetchProduct.pending, (state)=>{
            state.status = "loading"
        }).
        addCase(fetchProduct.fulfilled, (state,action)=>{
            state.status = "succeeded";
            state.item = action.payload;
        }).
        addCase(fetchProduct.rejected, (state)=>{
            state.status = "failed";
            // state.items = action.payload
        })
    }
})
export default productSlice.reducer;



