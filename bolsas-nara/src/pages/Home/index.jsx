import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../../services/api"
import fotoBolsaBebe from "../../assets/bolsa-bebe.jpeg"
import fotoBolsaCouro from "../../assets/bolsa-couro.jpeg"
import fotoBolsaGrife from "../../assets/bolsa-grife.jpeg"
import fotoBolsaPano from "../../assets/bolsa-pano.jpeg"
import fotoBolsaViagem from "../../assets/bolsa-viagem.jpeg"
import "./style.css"

export default function Home() {
  const [bolsas, setBolsas] = useState([])

  useEffect(() => {
    api.get("/bolsas").then((resposta) => {
      setBolsas(resposta.data)
    })
  }, [])

  const fotosPorId = {
    1: fotoBolsaCouro,
    2: fotoBolsaPano,
    3: fotoBolsaBebe,
    4: fotoBolsaGrife,
    5: fotoBolsaViagem,
  }

  const bolsasDestaque = bolsas.slice(0, 3)

  return (
    <section className="pagina-inicial">
      <div className="chamada-principal">
        <p className="texto-colecao">COLEÇÃO NARA LUZ</p>
        <h1>Bolsas que completam você</h1>
        <p className="texto-apoio">
          Modelos elegantes para o trabalho, para sair
          e para todos os dias.
        </p>
        <Link to={"/catalogo"} className="botao-catalogo">
          Ver catálogo
        </Link>
      </div>

      <div className="cabecalho-destaques">
        <h2>Destaques</h2>
        <Link to={"/catalogo"} className="link-ver-todas">
          Ver todas
        </Link>
      </div>

      <div className="grade-bolsas">
        {bolsasDestaque.map((bolsa) => (
          <article className="cartao-bolsa" key={bolsa.id}>
            <div className="foto-bolsa">
              {bolsa.foto !== "" && bolsa.foto !== undefined ? (
                <img src={bolsa.foto} alt={bolsa.nome} />
              ) : fotosPorId[bolsa.id] !== undefined ? (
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