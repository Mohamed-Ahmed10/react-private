import { useContext } from "react"
import { themeContext } from "../context/ThemeProvider"

export default function Nav() {
    const theme = useContext(themeContext)

    return (
        <div>
            Nav
            <button onClick={theme?.toggleTheme}>Change theme</button>
        </div>
    )
}
