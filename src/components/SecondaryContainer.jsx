import { useSelector } from "react-redux";
import { MovieList } from "./MovieList";


export const SecondaryContainer = ()=>{
    const movies = useSelector((store)=>store.movies);

    return ( movies &&
        <div className=" bg-black">
            <div className="-mt-52 relative z-20 ">
<MovieList movies={movies.movie} title={"Now Playing"}/>
            <MovieList movies={movies.popularMovie} title={"Popular"}/>
            {/* <MovieList movies={movies} title={"Horror"}/>
            <MovieList movies={movies} title={"US TV Shows"}/> */}
            </div>
            
        </div>
    );
}