import { useSelector } from "react-redux"

export const useAppConfig = ()=> {
  const langSelected = useSelector(store => store.appConfig.lang);
  return langSelected;
}