import { MovieCard } from "./MovieCard"

export const MovieList = ({ movies, title }) => {
    console.log(movies, 'movies12456');
    if (!movies) return;

    return (
        <div className="px-6">
            <h1 className="text-3xl py-4 text-white">{title}</h1>
 <div className="flex overflow-x-scroll">
        <div className="flex"> 
            {movies.map((t1) => {
                return <MovieCard posterPath={t1.poster_path} />
            })}
            {/* <MovieCard posterPath = {movies?.movie[0].poster_path}/>    */}
        </div>
    </div>
        </div>
   
    )
}