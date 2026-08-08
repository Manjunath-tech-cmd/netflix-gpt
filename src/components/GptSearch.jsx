import { useDispatch } from "react-redux";
import { toggleGPtView } from "../util/gptSlice";
import { SearchBar } from "./SearchBar";

export const GptSearch = () => {
    return (<>
        <div className="m-10 p-10">
            <SearchBar />
        </div>

    </>);
}