import { configureStore } from "@reduxjs/toolkit";
import { useReducer } from "react";
import userReducer from "./userSlice"
import moviesReducer from "./MovieSlice"


export const appStoe = configureStore({
    reducer: {
        user: userReducer,
        movies: moviesReducer
    },
});