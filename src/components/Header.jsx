import React, { useEffect } from 'react'
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { onAuthStateChanged } from "firebase/auth";
import { addUser, removeUser } from '../util/userSlice'
import { toggleGPtView } from '../util/gptSlice';
import { SUPPORTED_LANG } from '../constants';
import { lang } from '../util/lang';
import { changeLanguage } from '../util/configSlice';
import { useAppConfig } from '../customHook/useAppConfig';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  

  const auth = getAuth();
  const handleSignOut = ()=>{
    signOut(auth).then(() => {
    dispatch(removeUser())
    navigate('/');  
    }).catch((error) => {
      // An error happened.
    });
  }

  const handleGptBtn = () => {
    dispatch(toggleGPtView());
  }

  const handleLangSelection = (event)=>{
    dispatch(changeLanguage(event.target.value));
  }

  useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                const {uid, email} = user;
                dispatch(addUser({uid: uid, email: email}));
                navigate('/browse');
                
            } else {
                // User is signed out
                dispatch(removeUser());
                navigate('/');
                
            }
        });
    }, []);

  return (
    <div className='absolute px-8 py-2 bg-gradient-to-b from-black w-screen flex justify-between z-10'>
        <img 
        className='w-40'
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAVBEN9I57czDc_uW4ZnDTNTb9hWvK70hYAqf0VNv_dsufIxZqfNclKrp7ugn5j0DkKCYy_4ncEpi6fJk1wpPuLO61r5YUWiEbVjxFpCESIWdJwAAOvAX.svg" alt="" />
        <div className='flex p-2'>
        <select  onChange={handleLangSelection}  className='p-2 m-2 bg-gray-900 text-white' name="" id="">
          {
            SUPPORTED_LANG.map((lang) => <option key={lang.identifier} value={lang.identifier}> {lang.name} </option>)
          }
        </select>
             <button  onClick={handleGptBtn} className='py-2 px-4 mx-4 my-2 bg-purple-800 text-white' >
            GPT Search
          </button>
          <button onClick={handleSignOut} className='font-bold text-white'>logout</button>
        </div>
           
    </div>
    
  )
}

export default Header