import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Catalogo from './pages/Catalogo'

function App() {

  return (
    <>
    <BrowserRouter>
    <Header />
    
    <Routes>
    <Route path='/' element={<Home />}/>
    <Route path='/catalogo' element={<Catalogo />}/>
    </Routes>

    <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
