import { useDispatch } from "react-redux";
import { addMovieTrailer } from "../util/MovieSlice";
import { useEffect } from "react";
import { API_OPTION } from "../constants";

export const useMovieTrailer = (id)=>{
    console.log(id,'id');
    const dispatch = useDispatch();
    const getMovieVideos = async () => {
        const data = await fetch("https://api.themoviedb.org/3/movie/1368337/videos?language=en-US", API_OPTION);

        const json = await data.json();
        console.log(json,'json');


        const filteredData = json.results.filter((video) => video.type == 'Trailer');
        const trailer = filteredData.length ? filteredData[0] : json?.results[0];
        dispatch(addMovieTrailer(trailer));
        // setKey(trailer.key)
    }

    useEffect(() => {
        getMovieVideos();
    }, []);
}