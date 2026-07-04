import React, { useState } from 'react'
import Header from './Header'

export const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleForm = () => {
    setIsSignInForm(!isSignInForm);
  }

  return (
    <div >
      <Header />
      <div className='absolute'>
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/2f42605e-e786-4a06-8612-ebc67c55ba6c/web/IN-en-20260629-TRIFECTA-perspective_76b17e8c-cff9-4c65-9938-08ca5029be6b_small.jpg" alt="" />
      </div>
      <form className='w-3/12 bg-black absolute p-12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80' action="" >
        <h1 className='font-bold text-3xl py-4'>{isSignInForm ? 'Sign In' : 'Sign Up'}</h1>
        {
          !isSignInForm && (
            <input type="text" placeholder='Full Name' className='p-4 my-4 w-full bg-gray-700' />
          )
        }
        <input type="text" placeholder='Email Address' className='p-4 my-4 w-full bg-gray-700' />
        <input type="password" placeholder='Password' className='p-4 my-4 w-full bg-gray-700' />
        <button className='p-4 my-6 bg-red-700 w-full'>Sign In</button>
        <p className='cursor-pointer' onClick={toggleForm}>
          {isSignInForm ? 'New to Netflix? Sign Up Now' : 'Already Registered? Sign In Now'}
        </p>
      </form>
    </div>

  )
}
