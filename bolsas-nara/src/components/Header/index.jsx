import { useState } from "react"
import "./style.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBagShopping, faBars, faCircleInfo, faHouse, faPlus, faXmark } from "@fortawesome/free-solid-svg-icons"
import { Link, NavLink } from "react-router-dom"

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

        <button onClick={() => setMenuAberto(menuAberto === true ? false : true)}
        aria-label={menuAberto === true ? "Fechar menu" : "Abrir menu"} className="bntn-menu-lateral">
            <FontAwesomeIcon icon={menuAberto === true ? faXmark : faBars} />
        </button>

        <Link to={'/'} aria-label="Logo marca ir para a página inícial." onClick={fecharMenu} className="marca">
        <span className="nome-nara">Nara</span>
        <span className="nome-luz"> Luz</span>
        </Link>

        <Link to={'/catalogo'} onClick={fecharMenu} aria-label="Ver catálogo." className="atalho-catalogo">
        <FontAwesomeIcon icon={faBagShopping} />
        </Link>
        </header>

        {menuAberto === true &&(
            <div className="overlay" onClick={fecharMenu}/>
        )}

        <aside className={menuAberto === true ? 'barra-lateral-aberta' : 'barra-lateral-fechada'}>
            <nav className="menu-lateral">
                <NavLink to={'/'} end onClick={fecharMenu} className={'item-inicio'}>
                <FontAwesomeIcon icon={faHouse}/>
                <span>Início</span>
                </NavLink>

                <NavLink to={'/catalogo'} onClick={fecharMenu} className={'item-catalogo'}>
                <FontAwesomeIcon icon={faBagShopping}/>
                <span>Catálogo</span>
                </NavLink>

                <NavLink to={'/cadastro'} onClick={fecharMenu} className={'item-cadastrar'}>
                <FontAwesomeIcon  icon={faPlus}/>
                <span>Cadastrar</span>
                </NavLink>

                <NavLink to={'/sobre'} onClick={fecharMenu} className={'item-sobre'}>
                <FontAwesomeIcon icon={faCircleInfo} />
                <span>Sobre</span>
                </NavLink>
            </nav>
        </aside>
        </>
    )
}