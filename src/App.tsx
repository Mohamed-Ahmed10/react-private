import { useContext } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import { themeContext } from './context/ThemeProvider';
import Nav from './layout/Nav';
import About from './views/About';
import Contact from './views/Contact';
import Home from './views/Home';
import NotFound from './views/not-found';
import ProductDetails from './views/Product-details';
import Products from "./views/Products";

function App() {
  const theme = useContext(themeContext)

  return (
    <div className={theme?.theme}>
      <Nav />

      <Routes>
        <Route path='/' Component={Home} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' Component={Contact} />
        <Route path='/products' Component={Products} />
        <Route path='/products/:id' Component={ProductDetails} />
        <Route path='/*' Component={NotFound} />
      </Routes>

    </div>
  )
}

export default App
