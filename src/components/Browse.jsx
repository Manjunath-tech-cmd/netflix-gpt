import React, { useEffect } from 'react'
import Header from './Header'
import { API_OPTION } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addMovie } from '../util/MovieSlice';
import { useNowPlayingMovies } from '../customHook/useNowPlayingMovies';
import MainContainer from './MainContainer';
import { SecondaryContainer } from './SecondaryContainer';
import { usePopularMovies } from '../customHook/usePopularMovies';
import { GptSearch } from './GptSearch';

const Browse = () => {
  useNowPlayingMovies();
  usePopularMovies();
  const gptValue = useSelector(store => store.gptView.showGptView);
  console.log(gptValue, 'gptVal')
  return (
    <div>
      <Header />
   
      {
        gptValue ? <GptSearch /> : <>
          <MainContainer />
          <SecondaryContainer />
        </>
      }
      
    </div>
  )
}

export default Browse