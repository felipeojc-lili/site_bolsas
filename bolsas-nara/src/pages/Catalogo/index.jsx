import { useEffect, useState } from "react"
import api from "../../services/api"
import fotoBolsaBebe from "../../assets/bolsa-bebe.jpeg"
import fotoBolsaCouro from "../../assets/bolsa-couro.jpeg"
import fotoBolsaGrife from "../../assets/bolsa-grife.jpeg"
import fotoBolsaPano from "../../assets/bolsa-pano.jpeg"
import fotoBolsaViagem from "../../assets/bolsa-viagem.jpeg"
import "./style.css"

export default function Catalogo() {
  const [bolsas, setBolsas] = useState([])
  const [busca, setBusca] = useState("")

  const numeroWhatsApp = "71988656589"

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

  const bolsasFiltradas = bolsas.filter((bolsa) =>
    bolsa.nome.toLowerCase().includes(busca.toLowerCase())
  )

  function criarLinkWhatsApp(bolsa) {
    let mensagem =
      `Olá, Nara! Vi seu site e quero encomendar uma bolsa parecida com esta:\n\n` +
      `Bolsa: ${bolsa.nome}\n` +
      `Valor aproximado: R$ ${bolsa.preco}\n` +
      `Descrição: ${bolsa.descricao}\n\n` +
      `Você pode me passar mais informações?`

    if (bolsa.foto !== "" && bolsa.foto !== undefined) {
      mensagem = mensagem + `\n\nFoto do modelo: ${bolsa.foto}`
    }

    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`
  }

  return (
    <section className="pagina-catalogo">
      <div className="chamada-catalogo">
        <p className="texto-colecao-catalogo">COLEÇÃO NARA LUZ</p>
        <h1>Catálogo de bolsas</h1>
        <p className="texto-apoio-catalogo">
          Estes modelos são demonstrativos. Clique na bolsa que você
          gostou para encomendar pelo WhatsApp.
        </p>
      </div>

      <div className="busca-catalogo">
        <label htmlFor="busca-bolsa">Buscar bolsa</label>
        <input
          id="busca-bolsa"
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Digite o nome da bolsa"
        />
      </div>

      {bolsasFiltradas.length === 0 ? (
        <p className="mensagem-catalogo">
          Nenhuma bolsa encontrada.
        </p>
      ) : (
        <div className="grade-catalogo">
          {bolsasFiltradas.map((bolsa) => (
            <a
              className="cartao-catalogo"
              href={criarLinkWhatsApp(bolsa)}
              target="_blank"
              rel="noreferrer"
              key={bolsa.id}
            >
              <div className="foto-catalogo">
                {bolsa.foto !== "" && bolsa.foto !== undefined ? (
                  <img src={bolsa.foto} alt={bolsa.nome} />
                ) : fotosPorId[bolsa.id] !== undefined ? (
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
