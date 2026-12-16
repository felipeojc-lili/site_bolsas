import { Link } from "react-router-dom"
import fotoSobre from "../../assets/bolsa-grife.jpeg"
import "./style.css"

export default function Sobre() {
  const numeroWhatsApp = "5571999999999"

  const mensagemWhatsApp = encodeURIComponent(
    "Olá, Nara! Vi seu site e quero saber mais sobre as bolsas sob encomenda."
  )

  return (
    <section className="pagina-sobre">
      <div className="apresentacao-sobre">
        <div className="texto-sobre">
          <p className="texto-colecao-sobre">SOBRE A NARA LUZ</p>
          <h1>Bolsas feitas sob encomenda para você</h1>

          <p>
            A Nara Luz nasceu para criar bolsas bonitas, práticas e
            pensadas para o dia a dia de cada cliente.
          </p>

          <p>
            Aqui no site, você encontra modelos demonstrativos para
            conhecer os estilos disponíveis e ter uma ideia do valor
            aproximado de cada bolsa.
          </p>

          <p>
            Gostou de algum modelo? Clique nele no catálogo e fale
            diretamente com a Nara pelo WhatsApp para combinar os
            detalhes da sua encomenda.
          </p>

          <div className="botoes-sobre">
            <Link to="/catalogo" className="botao-catalogo-sobre">
              Ver catálogo
            </Link>

            <a
              href={`https://wa.me/${numeroWhatsApp}?text=${mensagemWhatsApp}`}
              target="_blank"
              rel="noreferrer"
              className="botao-whatsapp-sobre"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="foto-sobre">
          <img src={fotoSobre} alt="Bolsas da coleção Nara Luz" />
        </div>
      </div>

      <div className="como-funciona-sobre">
        <p className="texto-colecao-sobre">COMO FUNCIONA</p>
        <h2>Encomende em três passos</h2>

        <div className="passos-sobre">
          <article className="passo-sobre">
            <span>1</span>
            <h3>Escolha um modelo</h3>
            <p>
              Veja as bolsas demonstrativas no catálogo e escolha a
              que mais combina com você.
            </p>
          </article>

          <article className="passo-sobre">
            <span>2</span>
            <h3>Fale pelo WhatsApp</h3>
            <p>
              Clique na bolsa escolhida e envie a mensagem pronta
              para a Nara.
            </p>
          </article>

          <article className="passo-sobre">
            <span>3</span>
            <h3>Combine os detalhes</h3>
            <p>
              Converse sobre modelo, valor, prazo e todos os detalhes
              da sua encomenda.
            </p>
          </article>
        </div>
      </div>

      <div className="aviso-sobre">
        <h2>Modelos demonstrativos</h2>
        <p>
          As bolsas apresentadas neste site servem como demonstração.
          Os valores são aproximados e podem variar conforme o modelo
          e os detalhes combinados na encomenda.
        </p>
      </div>
    </section>
  )
}