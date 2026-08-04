import React, { useEffect } from 'react'
import Header from './Header'
import { API_OPTION } from '../constants';
import { useDispatch } from 'react-redux';
import { addMovie } from '../util/MovieSlice';
import { useNowPlayingMovies } from '../customHook/useNowPlayingMovies';
import MainContainer from './MainContainer';
import { SecondaryContainer } from './SecondaryContainer';
import { usePopularMovies } from '../customHook/usePopularMovies';

const Browse = () => {
  useNowPlayingMovies();
  usePopularMovies();
  return (
    <div>
      <Header/>
      {/* -- Main Contaainer
            -- VideoTitle
            -- VideoBackground
      -- Secondary Container
            -- MoviesList */}

         <MainContainer/>
         <SecondaryContainer/>   
    </div>
  )
}

export default Browse