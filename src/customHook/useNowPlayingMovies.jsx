import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTION } from "../constants";
import { addMovie } from "../util/MovieSlice";

export const useNowPlayingMovies = () => {
    const dispatch = useDispatch();
  const getMovie = async () => {
    const res =  await fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', API_OPTION);
    const data  = await res.json();
    dispatch(addMovie(data.results));
    console.log(data);
  }
  useEffect(()=>{
    getMovie();
  }, []);
}