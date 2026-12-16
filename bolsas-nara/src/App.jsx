import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Catalogo from "./pages/Catalogo"
import Sobre from "./pages/Sobre"
import "./App.css"
import Infos from "./pages/Infos"

function PaginaNaoEncontrada() {
  return (
    <section className="pagina-nao-encontrada">
      <p className="codigo-nao-encontrada">404</p>
      <h1>Página não encontrada</h1>
      <p>
        O endereço que você tentou abrir não existe ou foi removido.
      </p>
      <Link to="/" className="botao-voltar-inicio">
        Voltar para o início
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/infos" element={<Infos />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}