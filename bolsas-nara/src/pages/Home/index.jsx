import { Link } from "react-router-dom"
import banco from "../../../db.json"
import fotoBolsaCouro from "../../assets/bolsa-couro.jpeg"
import fotoBolsaPano from "../../assets/bolsa-pano.jpeg"
import fotoBolsaBebe from "../../assets/bolsa-bebe.jpeg"
import fotoBolsaGrife from "../../assets/bolsa-grife.jpeg"
import fotoBolsaViagem from "../../assets/bolsa-viagem.jpeg"
import "./style.css"

export default function Home() {
  const bolsas = banco.bolsas

  const fotosPorId = {
    1: fotoBolsaCouro,
    2: fotoBolsaPano,
    3: fotoBolsaBebe, 
    4: fotoBolsaGrife,
    5: fotoBolsaViagem,
  }

  return (
    <section className="pagina-inicial">
      <div className="chamada-principal">
        <p className="texto-colecao">COLEÇÃO NARA LUZ</p>
        <h1>Bolsas que completam você</h1>
        <p className="texto-apoio">
          Modelos demonstrativos feitos sob encomenda, com valores aproximados.
          Escolha o modelo e combine os detalhes pelo WhatsApp.
        </p>
        <Link className="botao-catalogo" to="/catalogo">
          Ver catálogo
        </Link>
      </div>

      <div className="cabecalho-destaques">
        <h2>Destaques</h2>
        <Link className="link-ver-todas" to="/catalogo">
          Ver todas →
        </Link>
      </div>

      {/* Utilizo o article aqui pois este tema de card de bolsas é algo que faz sentido sozinho, por isso a utilizaçã */}
      <div className="grade-bolsas">
        {bolsas.slice(0, 3).map((bolsa) => (
          <article className="cartao-bolsa" key={bolsa.id}>
            <div className="foto-bolsa">
              {fotosPorId[bolsa.id] ? (
                <img src={fotosPorId[bolsa.id]} alt={bolsa.nome} />
              ) : (
                <span>👜</span>
              )}
            </div>

            <div className="informacoes-bolsa">
              <h3>{bolsa.nome}</h3>
              <p>{bolsa.descricao}</p>
              <strong>R$ {bolsa.preco}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}