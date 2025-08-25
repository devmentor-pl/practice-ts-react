import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

const useTheme = () => {
    const context = useContext(ThemeContext);

   if ( context === undefined ) {
    throw new Error("Błąd")
   } else {
    return  context 
   }
}

export default useTheme