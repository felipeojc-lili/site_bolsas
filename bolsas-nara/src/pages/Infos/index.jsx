import { Link } from "react-router-dom"
import "./style.css"

export default function Infos() {
  return (
    <section className="pagina-infos">
      <div className="cabecalho-infos">
        <p className="texto-colecao-infos">INFORMAÇÕES</p>
        <h1>Sobre a estrutura do site</h1>
        <p className="texto-apoio-infos">
          Informações sobre o formato simples escolhido para este site.
        </p>
      </div>

      <article className="cartao-infos">
        <h2>Formato</h2>
        <p>
          O site foi feito neste formato para ser somente um mostruário para
          as clientes da minha colega Nara. A venda é feita pelo WhatsApp,
          pois ela gosta de conversar bastante com a cliente antes de fechar
          uma venda, já que suas bolsas são feitas sob encomenda.
        </p>
        <p>
          Deste jeito, ela não precisa mais perder tempo procurando fotos na
          galeria. Isso ajuda bastante, pois muitas vezes ela está ocupada,
          já que a maioria das suas vendas é feita no salão de beleza onde
          trabalha como manicure.
        </p>
      </article>

      <article className="cartao-infos">
        <h2>Simplicidade</h2>
        <p>
          Prezei pela simplicidade, focando apenas em demonstrar as bolsas e
          colocar um valor base para cada tipo. Fiz isso porque ela tem
          dificuldade em colocar um valor alto em seus trabalhos. Por isso,
          os valores exibidos funcionam como uma referência inicial: eles
          indicam que o preço daquele estilo de bolsa começa a partir
          daquele valor.
        </p>
      </article>

      <article className="cartao-infos aviso-infos">
        <h2>Valores ilustrativos</h2>
        <p>
          Os valores exibidos são apenas ilustrativos. Muitos deles estão
          abaixo do preço padrão das bolsas, por isso o valor final da
          encomenda deve ser confirmado diretamente com a Nara pelo
          WhatsApp. Esta página esta aqui somente para constextualizar
        </p>
      </article>

     

      <Link className="botao-infos" to="/catalogo">
        Ver catálogo
      </Link>
    </section>
  )
}