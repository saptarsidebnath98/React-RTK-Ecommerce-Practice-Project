import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export const getAlbums = createAsyncThunk(
    'albums/getAlbums',
    async (obj) => {
        return fetch(`https://jsonplaceholder.typicode.com/photos?_limit=${obj.limit}`).then((res) => res.json())
    }
)

const albumsSlice = createSlice({
    name: 'albums',
    initialState: {
        list : [],
        status : null,
    },
    extraReducers: (builder) => {
         builder.addCase(getAlbums.pending, (state) => {
                    state.status = 'loading'
                }),
        builder.addCase(getAlbums.fulfilled, (state, {payload}) => {
            state.list = payload;
            state.status = 'success'
        }),
        builder.addCase(getAlbums.rejected, (state) => {
            state.status = 'failed'
        })
    }
})

export default albumsSlice.reducer