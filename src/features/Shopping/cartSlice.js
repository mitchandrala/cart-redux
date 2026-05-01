import {createSlice} from "@reduxjs/toolkit"
const cartSlice = createSlice({
    name: "cart",
    initialState:{
        item: [],
        totalPrice: 0,
    },
    reducers:{
        addToCart(state, action){
            const existingItem = state.item.find(
                (item)=> item.id === action.payload.id
            );

            if(existingItem){
                existingItem.quantity += 1;
            } else {
                state.item.push({ ...action.payload, quantity: 1 });
            }

            state.totalPrice = state.item.reduce(
                (sum,item)=> sum + item.price * item.quantity, 0
            );
        },

        removeItemCart(state, action){
            state.item = state.item.filter(
                (item)=> item.id !== action.payload
            );

            state.totalPrice = state.item.reduce(
                (sum,item)=> sum + item.price * item.quantity, 0
            );
        },

        updateQuantity(state, action){
            const { id, val } = action.payload;

            const item = state.item.find(item => item.id === id);
            console.log(item)
            if(item){
                item.quantity = val;
            }

            state.totalPrice = state.item.reduce(
                (sum,item)=> sum + item.price * item.quantity, 0
            );
        },
        incrementQuantity(state, action) {
            const item = state.item.find(item => item.id === action.payload);
            if (item) {
                item.quantity += 1;
            }

            state.totalPrice = state.item.reduce(
                (sum, item) => sum + item.price * item.quantity,
            0);
        },
        decrementQuantity(state, action) {
            const item = state.item.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }

            state.totalPrice = state.item.reduce(
                (sum, item) => sum + item.price * item.quantity,
            0);
        }
    }
});

export default cartSlice.reducer;
export const {incrementQuantity,decrementQuantity,addToCart, removeItemCart, updateQuantity} = cartSlice.actions;
// export let {applytempUpdate,updateTempQuantity,removeItemCart,addToCart} =cartSlice.actions;