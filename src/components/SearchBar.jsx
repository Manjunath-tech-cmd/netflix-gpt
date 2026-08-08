import { useAppConfig } from "../customHook/useAppConfig";
import { lang } from "../util/lang"

export const SearchBar = ()=>{
    const selectedLang = useAppConfig();
    return (<div className="pt-[10%] flex justify-center">
    <form className="bg-black w-1/2 grid grid-cols-12">
        <input type="text" className="p-4 m-4 col-span-9" placeholder={lang[selectedLang].gptPlaceholder} />
        <button className="py-2 px-4 bg-red-700 m-4 text-white rounded-lg col-span-3">{lang[selectedLang].search}</button>
    </form>
    </div>)
}