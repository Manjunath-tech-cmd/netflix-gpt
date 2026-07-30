import React from 'react'
import { VideoTitle } from './VideoTitle'
import { VideoBackground } from './VideoBackground'
import { useSelector } from 'react-redux'

const MainContainer = () => {
  const movies = useSelector((store)=>store.movies?.movie);
  if(!movies) return;
  const mainMovie = movies[0];
  console.log(mainMovie,'mainMovie');
  const {title, overview, id} = mainMovie;
  return (
    <div>
        <VideoTitle title={title} overview={overview}/>
        <VideoBackground id={id}/>
    </div>
  )
}

export default MainContainer