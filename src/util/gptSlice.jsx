import { createSlice } from "@reduxjs/toolkit";

 const gptSlice = createSlice({
    name: 'gpt',
    initialState : {
        showGptView: false
    },
    reducers: {
        toggleGPtView: (state)=>{
            state.showGptView = !state.showGptView;
        }
    } 
});

export default gptSlice.reducer;

export const {toggleGPtView} = gptSlice.actions;