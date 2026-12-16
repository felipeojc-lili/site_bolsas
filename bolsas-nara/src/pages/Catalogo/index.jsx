import { useState } from "react"
import banco from "../../../db.json"
import fotoBolsaCouro from "../../assets/bolsa-couro.jpeg"
import fotoBolsaPano from "../../assets/bolsa-pano.jpeg"
import fotoBolsaBebe from "../../assets/bolsa-bebe.jpeg"
import fotoBolsaGrife from "../../assets/bolsa-grife.jpeg"
import fotoBolsaViagem from "../../assets/bolsa-viagem.jpeg"
import "./style.css"

const numeroWhatsApp = "5571999999999"

const categorias = [
  { valor: "todas", texto: "Todas" },
  { valor: "transversal", texto: "Alça transversal" },
  { valor: "mao", texto: "Mão" },
  { valor: "ombro", texto: "Ombro" },
]

export default function Catalogo() {
  const bolsas = banco.bolsas
  const [busca, setBusca] = useState("")
  const [categoria, setCategoria] = useState("todas")

  const fotosPorId = {
    1: fotoBolsaCouro,
    2: fotoBolsaPano,
    3: fotoBolsaBebe,
    4: fotoBolsaGrife,
    5: fotoBolsaViagem,
  }

  const bolsasFiltradas = bolsas.filter((bolsa) => {
    const nomeCombina = bolsa.nome
      .toLowerCase()
      .includes(busca.toLowerCase())

    const categoriaCombina =
      categoria === "todas" || bolsa.categoria === categoria

    return nomeCombina && categoriaCombina
  })

  function criarLinkWhatsApp(bolsa) {
    const mensagem = `Olá, Nara! Vi a ${bolsa.nome} no site, com valor aproximado de R$ ${bolsa.preco}. ${bolsa.descricao} Quero mais informações para encomendar.`

    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`
  }

  return (
    <section className="pagina-catalogo">
      <div className="chamada-catalogo">
        <p className="texto-colecao-catalogo">CATÁLOGO NARA LUZ</p>
        <h1>Escolha sua bolsa</h1>
        <p className="texto-apoio-catalogo">
          Os modelos são demonstrativos e os valores são aproximados.
          Clique em uma bolsa para encomendar pelo WhatsApp.
        </p>
      </div>

      <input
        className="busca-catalogo"
        type="search"
        placeholder="Buscar bolsa pelo nome"
        value={busca}
        onChange={(evento) => setBusca(evento.target.value)}
      />

      <div className="filtros-catalogo">
        {categorias.map((item) => (
          <button
            className={
              categoria === item.valor
                ? "filtro-catalogo filtro-ativo"
                : "filtro-catalogo"
            }
            key={item.valor}
            type="button"
            onClick={() => setCategoria(item.valor)}
          >
            {item.texto}
          </button>
        ))}
      </div>

      {bolsasFiltradas.length === 0 ? (
        <p className="mensagem-catalogo">Nenhuma bolsa encontrada.</p>
      ) : (
        <div className="grade-catalogo">
          {bolsasFiltradas.map((bolsa) => (
            <a
              className="cartao-catalogo"
              href={criarLinkWhatsApp(bolsa)}
              key={bolsa.id}
              target="_blank"
              rel="noreferrer"
            >
              <div className="foto-catalogo">
                {fotosPorId[bolsa.id] ? (
                  <img src={fotosPorId[bolsa.id]} alt={bolsa.nome} />
                ) : (
                  <span>👜</span>
                )}
              </div>

              <div className="informacoes-catalogo">
                <h2>{bolsa.nome}</h2>
                <p>{bolsa.descricao}</p>
                <strong>Valor aproximado: R$ {bolsa.preco}</strong>
                <span className="botao-whatsapp">
                  Encomendar pelo WhatsApp
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}