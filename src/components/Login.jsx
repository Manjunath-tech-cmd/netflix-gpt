import React, { useRef, useState } from 'react'
import Header from './Header'
import { checkValid } from '../util/validate';
import { auth } from '../util/firebasee';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const navigate = useNavigate();
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleForm = () => {
    setIsSignInForm(!isSignInForm);
    setEmailError(null);
  }

  const [emailError, setEmailError] = useState(null);

  const email = useRef(null);
  const password = useRef(null);

  const onBtnClick = () => {
    const message = checkValid(email.current.value);
    setEmailError(message);
    if (message) return;

    if (!isSignInForm) {
      // sign up logic 
      createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
        .then((userCredential) => {
          // Signed up 
          const user = userCredential.user;
          console.log(user);
          navigate('/browse');
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
        });
    } else {
      // signIn logic
      signInWithEmailAndPassword(auth, email.current.value, password.current.value)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
          navigate('/browse');
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
        });
    }

  }

  return (
    <div >
      <Header />
      <div className='absolute'>
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/2f42605e-e786-4a06-8612-ebc67c55ba6c/web/IN-en-20260629-TRIFECTA-perspective_76b17e8c-cff9-4c65-9938-08ca5029be6b_small.jpg" alt="" />
      </div>
      <form onSubmit={(e) => { e.preventDefault() }} className='w-3/12 bg-black absolute p-12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80' action="" >
        <h1 className='font-bold text-3xl py-4'>{isSignInForm ? 'Sign In' : 'Sign Up'}</h1>
        {
          !isSignInForm && (
            <input type="text" placeholder='Full Name' className='p-4 my-4 w-full bg-gray-700' />
          )
        }
        <input type="text" ref={email} placeholder='Email Address' className='p-4 my-4 w-full bg-gray-700' />
        <input type="password" ref={password} placeholder='Password' className='p-4 my-4 w-full bg-gray-700' />
        <p className='text-red-500 font-bold text-lg py-2'>{emailError}</p>
        <button className='p-4 my-6 bg-red-700 w-full' onClick={onBtnClick}>Sign In</button>
        <p className='cursor-pointer' onClick={toggleForm}>
          {isSignInForm ? 'New to Netflix? Sign Up Now' : 'Already Registered? Sign In Now'}
        </p>
      </form>
    </div>

  )
}
