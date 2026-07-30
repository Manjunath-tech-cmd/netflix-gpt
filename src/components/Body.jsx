import React, { useEffect } from 'react'
import { Login } from './Login'
import Browse from './Browse'
import { createBrowserRouter, RouterProvider, useNavigate } from 'react-router-dom'
import { auth } from '../util/firebasee'
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from 'react-redux'
import { addUser, removeUser } from '../util/userSlice'

const Body = () => {
    const dispatch = useDispatch();
    
    

    const appRoutes = createBrowserRouter([
        {
            path: "/",
            element: <Login />
        },
        {
            path: '/browse',
            element: <Browse />
        }
    ])

    return (
        <div>
            <RouterProvider router={appRoutes} />
        </div>

    )
}

export default Body