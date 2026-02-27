import { useContext, useState } from 'react';
import './App.css';
import { themeContext } from './context/ThemeProvider';
import Nav from './layout/Nav';
import About from './views/About';
import Contact from './views/Contact';
import Products from "./views/Products";

function App() {
  const theme = useContext(themeContext)
  let [show, setShow] = useState<boolean>(true)

  // const name = "Mohamed",
  //   lastName = "Ahmed"
  // const username = `${name} ${lastName}`


  return (
    <div className={theme?.theme}>
      <Nav />
      <About />
      <Contact />
      <hr />
      <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
      {show && <Products />}
    </div>
  )
}

export default App
