import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import darkModeReducer from '../features/darkMode/darkModeSlice'
import albumsReducer from '../features/albums/albumsSlice'
import imageListReducers from '../features/imageList/imageSlice'

export const store = configureStore({
  reducer: {
    cartItems : cartReducer,
    darkMode : darkModeReducer,
    albums : albumsReducer,
    imageList : imageListReducers,
  },
})