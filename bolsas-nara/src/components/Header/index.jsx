import { useState } from "react"
import "./style.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons"
import { Link } from "react-router-dom"

export default function Header(){
    const [menuAberto,setMenuAberto] = useState(false)
    
    // Deixa o menu lateral em estado false, o que faz com que ele feche
    // True = aberto False = fechado
    function fecharMenu(){
        setMenuAberto(false)
    }

    return(
        <>
        <header className="topo-page">

        <button onClick={() => setMenuAberto(menuAberto)}
        aria-label={menuAberto === true ? "Fechar menu" : "Abrir menu"} className="bntn-menu-lateral">
            <FontAwesomeIcon icon={menuAberto === true ? faXmark : faBars} />
        </button>

        <Link to={'/'} aria-label="Logo marca ir para a página inícial." onClick={fecharMenu}>
        <span className="nome-nara">Nara</span>
        <span className="nome-luz"> Luz</span>
        </Link>
        
        </header>
        </>
    )
}