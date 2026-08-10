import { useRef } from "react";
import { useAppConfig } from "../customHook/useAppConfig";
import { lang } from "../util/lang"
import { client } from "../util/openAi";
import { API_OPTION, moviesByGenre } from "../constants";
import { useDispatch } from "react-redux";
import { addSearchedMovies } from "../util/gptSlice";

export const SearchBar = ()=>{
    const searchText = useRef(null);
    const selectedLang = useAppConfig();
    const dispatch = useDispatch();

    const getTMDBMovies = async (movie)=> {
        const response = await fetch('https://api.themoviedb.org/3/search/movie?query='+ movie +'&include_adult=false&language=en-US&page=1', API_OPTION);
        const json = await response.json();
        return json;
    }


    const handleGptSearchbtn =  async () => {
        let searchedMovies;
        if(searchText.current?.value.toLowerCase().includes("action")) {
            searchedMovies = moviesByGenre.Action;
        } 

        if(searchText.current?.value.toLowerCase().includes("romance")) {
            searchedMovies = moviesByGenre.Romance;
        } 
        if(searchText.current?.value.toLowerCase().includes("thriller")) {
            searchedMovies = moviesByGenre.Thriller;
        } 

        if(searchText.current?.value.toLowerCase().includes("mystery")) {
            searchedMovies = moviesByGenre.Mystery;
        } 

        if(searchText.current?.value.toLowerCase().includes("comedy")) {
            searchedMovies = moviesByGenre.comedy;
        } 


      const tmdbMovies = await Promise.all(searchedMovies.map(movie=>getTMDBMovies(movie)));
      dispatch(addSearchedMovies(tmdbMovies));
    }




    return (<div className="pt-[10%] flex justify-center">
    <form className="bg-black w-1/2 grid grid-cols-12" onSubmit={(e)=>e.preventDefault()}>
        <input ref={searchText} type="text" className="p-4 m-4 col-span-9" placeholder={lang[selectedLang].gptPlaceholder} />
        <button className="py-2 px-4 bg-red-700 m-4 text-white rounded-lg col-span-3"
             onClick={handleGptSearchbtn}
        >
            {lang[selectedLang].search}
        </button>
    </form>
    </div>)
}