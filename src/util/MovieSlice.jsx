import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name: 'movie',
    initialState: {
        movie: null,
        trailer: null,
        popularMovie: null
    },
    reducers: {
        addMovie : (state, action) => {
            state.movie = action.payload;
        },
        addMovieTrailer: (state, action)=>{
            state.trailer = action.payload;
        },
        addPopularMovie: (state, action)=>{
            state.popularMovie = action.payload;
        }
    }
});

export default movieSlice.reducer;

export const {addMovie, addMovieTrailer, addPopularMovie} = movieSlice.actions; 