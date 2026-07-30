import { useEffect, useState } from "react";
import { API_OPTION } from "../constants";
import { useDispatch, useSelector } from "react-redux";
import { addMovieTrailer } from "../util/MovieSlice";
import { useMovieTrailer } from "../customHook/useMovieTrailer";

export const VideoBackground = ({ id }) => {
    // const [key, setKey] = useState(null);
    
        const trailerVideo = useSelector((store)=>store.movies?.trailer);
        useMovieTrailer(id);
    
    return (<>
        <iframe 
        className="w-screen aspect-video"
        src={"https://www.youtube.com/embed/"+ trailerVideo?.key + "?&autoplay=1&mute=1"} 
        title="YouTube video player" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        >
        </iframe>
    </>);
}