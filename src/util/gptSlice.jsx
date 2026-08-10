import { createSlice } from "@reduxjs/toolkit";

 const gptSlice = createSlice({
    name: 'gpt',
    initialState : {
        showGptView: false,
        movieResults: null
    },
    reducers: {
        toggleGPtView: (state)=>{
            state.showGptView = !state.showGptView;
        },
        addSearchedMovies: (state, action)=> {
            state.movieResults = action.payload;
        }
    } 
});

export default gptSlice.reducer;

export const {toggleGPtView, addSearchedMovies} = gptSlice.actions;