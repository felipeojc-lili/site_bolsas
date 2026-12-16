import { Link } from "react-router-dom"
import "./style.css"

export default function Footer() {
  const numeroWhatsApp = "5571999999999"
  const usuarioInstagram = "nara.luz"

  const mensagemWhatsApp = encodeURIComponent(
    "Olá, Nara! Vi seu site e quero saber mais sobre as bolsas sob encomenda."
  )

  const anoAtual = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="conteudo-rodape">
        <div className="marca-rodape">
          <Link to="/" className="logo-rodape">
            <span className="nome-nara-rodape">Nara</span>
            <span className="nome-luz-rodape"> Luz</span>
          </Link>

          <p>
            Bolsas feitas sob encomenda, com modelos demonstrativos
            e valores aproximados.
          </p>
        </div>

        <nav className="navegacao-rodape">
          <h2>Navegação</h2>
          <Link to="/">Início</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/cadastro">Cadastrar</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>

        <div className="contato-rodape">
          <h2>Contato</h2>

          <a
            href={`https://wa.me/${numeroWhatsApp}?text=${mensagemWhatsApp}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

          <a
            href={`https://www.instagram.com/${usuarioInstagram}/`}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>

          <p>Encomendas pelo WhatsApp.</p>
        </div>
      </div>

      <div className="parte-final-rodape">
        <p>© {anoAtual} Nara Luz. Todos os direitos reservados.</p>
        <p>Modelos demonstrativos. Valores aproximados.</p>
      </div>
    </footer>
  )
}