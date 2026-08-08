import { useDispatch } from "react-redux"
import { toggleGPtView } from "../util/gptSlice";

export const VideoTitle = ({ title, overview }) => {
 
    return (<div className="w-screen aspect-video bg-gradient-to-r from-black pt-36 px-12 absolute text-white">
        <h1 className="text-6xl font-bold">{title}</h1>
        <p className="py-6 text-lg w-1/4">{overview}</p>
        <div>
            <button className="bg-gray-500 text-white p-4 px-16 text-xl">Play</button>
            <button className="mx-2 bg-red-500 text-white p-4 px-16 text-xl">MoreInfo</button>
         
        </div>
    </div>)
}