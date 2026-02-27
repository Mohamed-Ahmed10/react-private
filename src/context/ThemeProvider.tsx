import { createContext, useState } from "react";


type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

export const themeContext = createContext<ThemeContextType | undefined>(undefined)

export default function ThemeProvider({ children }: { children: React.ReactNode }) {

    const [theme, setTheme] = useState<Theme>("dark");


    function toggleTheme() {
        setTheme(theme === "light" ? "dark" : "light");
    }
    return (
        <themeContext.Provider value={{ theme, toggleTheme }}>{children}</themeContext.Provider>
    )
}
