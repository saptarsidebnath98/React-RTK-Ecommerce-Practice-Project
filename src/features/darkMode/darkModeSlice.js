import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: JSON.parse(localStorage.getItem('darkMode')) || false,
}

export const darkModeSlice = createSlice({
  name: 'darkMode',
  initialState,
  reducers: {
    toggleMode: (state) => {
      state.value = !state.value;
      localStorage.setItem('darkMode', JSON.stringify(state.value));
    },
  },
})

// Action creators are generated for each case reducer function
export const { toggleMode } = darkModeSlice.actions

export default darkModeSlice.reducer