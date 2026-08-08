import { configureStore } from "@reduxjs/toolkit";
import { useReducer } from "react";
import userReducer from "./userSlice"
import moviesReducer from "./MovieSlice"
import gptReducer from "./gptSlice"
import configReducer from "./configSlice"


export const appStoe = configureStore({
    reducer: {
        user: userReducer,
        movies: moviesReducer,
        gptView: gptReducer,
        appConfig: configReducer
    },
});