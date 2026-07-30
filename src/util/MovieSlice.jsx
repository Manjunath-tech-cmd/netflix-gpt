import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name: 'movie',
    initialState: {
        movie: null,
        trailer: null
    },
    reducers: {
        addMovie : (state, action) => {
            state.movie = action.payload;
        },
        addMovieTrailer: (state, action)=>{
            state.trailer = action.payload;
        }
    }
});

export default movieSlice.reducer;

export const {addMovie, addMovieTrailer} = movieSlice.actions; 