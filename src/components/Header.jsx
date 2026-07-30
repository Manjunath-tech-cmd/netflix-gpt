import React, { useEffect } from 'react'
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { onAuthStateChanged } from "firebase/auth";
import { addUser, removeUser } from '../util/userSlice'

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
    <div className='absolute px-8 py-2 bg-gradient-to-b from-black w-screen flex justify-between'>
        <img 
        className='w-40 z-8'
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAVBEN9I57czDc_uW4ZnDTNTb9hWvK70hYAqf0VNv_dsufIxZqfNclKrp7ugn5j0DkKCYy_4ncEpi6fJk1wpPuLO61r5YUWiEbVjxFpCESIWdJwAAOvAX.svg" alt="" />
        <div>
          <button onClick={handleSignOut} className='font-bold text-white'>logout</button>
        </div>
    </div>
  )
}

export default Header