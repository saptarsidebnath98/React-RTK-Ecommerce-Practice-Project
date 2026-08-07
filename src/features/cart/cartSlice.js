import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: JSON.parse(localStorage.getItem('cartItems')) || [],
}

export const cartSlice = createSlice({
  name: 'cartItems',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.value = [...state.value, action.payload];
      localStorage.setItem('cartItems', JSON.stringify(state.value));
    },
    resetCart: (state) => {
      state.value = [];
      localStorage.setItem('cartItems', JSON.stringify(state.value));
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToCart, resetCart } = cartSlice.actions

export default cartSlice.reducer