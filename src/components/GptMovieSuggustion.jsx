import { useSelector } from "react-redux";
import { MovieList } from "./MovieList";

export const GptMovieSuggustion = () => {
    const { movieResults } = useSelector(store => store.gptView);
    if (!movieResults) return;
    console.log(movieResults, 'storeRes');
    return (<>
        <div className="p-4 m-4 bg-black text white bg-opacity-70">
            {
                movieResults.map(movie => {
                    return <MovieList movies={movie.results} title="test" />
                })
            }
        </div>
    </>);
}