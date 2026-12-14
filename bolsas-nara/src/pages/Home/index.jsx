import { useEffect, useState } from 'react'
import './style.css'
import api from '../../services/api'
import { Link, NavLink } from 'react-router-dom'

export default function Home(){
    const [bolsas,setBolsas] = useState([])

    useEffect(() => {
        api.get("/bolsas").then((reponse) =>{
            setBolsas(reponse.data)
        })
    },[])

    // Aqui ficará as bolsas em destaque com limite de três algo parecido com o limit do MySQL
    const bolsasDestaque = bolsas.slice(0,3)

    return(
        <>
        <section className='pagina-incial'>
            <div className='topo-home'>
            <p className='frase-marca'>Artes únicas e exlcusivas para você</p>
            <h1 className='titulo'>Bolsas que encantam</h1>
            <p className='subtitulo'>Bolsas elegantes para se encantar e apaixonar.</p>

            <Link className='link-catalogo' to={'/catalogo'} aria-label='Botão ver catalogo.'>
            Ver catalogo
            </Link>
            </div>

            <div className='cabecalho-destaque'>

            </div>
        </section>
        </>
    )
}