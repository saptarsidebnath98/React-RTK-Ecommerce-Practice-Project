import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import darkModeReducer from '../features/darkMode/darkModeSlice'

export const store = configureStore({
  reducer: {
    cartItems : cartReducer,
    darkMode : darkModeReducer,
  },
})