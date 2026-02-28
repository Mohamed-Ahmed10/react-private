import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { themeContext } from "../context/ThemeProvider";

interface Route {
    name: string;
    path: string
}
export default function Nav() {
    const theme = useContext(themeContext)
    const routes: Route[] = [
        {
            name: "Home",
            path: "/"
        },
        {
            name: "About",
            path: "/about"
        },
        {
            name: "Contact",
            path: "/contact"
        },
        {
            name: "Products",
            path: "/products"
        }
    ]

    return (
        <div>
            <ul>
                {
                    routes.map((route, i) =>
                        <li key={i}>
                            <NavLink to={route.path}>{route.name}</NavLink>
                        </li>
                    )
                }
            </ul>
            <button onClick={theme?.toggleTheme}>Change theme</button>
        </div>
    )
}
