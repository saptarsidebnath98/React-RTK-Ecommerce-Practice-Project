import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export const getImages = createAsyncThunk(
    'imageList/getImages',
    async () => {
        return fetch(`https://picsum.photos/v2/list`).then((res) => res.json())
    }
)

const imageSlice = createSlice({
    name: 'imageList',
    initialState: {
        list : [],
        status : null,
    },
    extraReducers: (builder) => {
         builder.addCase(getImages.pending, (state) => {
                    state.status = 'loading'
                }),
        builder.addCase(getImages.fulfilled, (state, {payload}) => {
            state.list = payload;
            state.status = 'success'
        }),
        builder.addCase(getImages.rejected, (state) => {
            state.status = 'failed'
        })
    }
})

export default imageSlice.reducer