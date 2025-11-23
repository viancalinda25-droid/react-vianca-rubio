import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'
import './App.css'

export default function App() 
{
  return (
    <div className="contenedor-sitio">
      <header className="encabezado">
        <div className="header-banner" role="img" aria-label="banner decorativo"></div>
        <NavBar />
      </header>

            <div className="layout">
              <aside className="barra-izquierda" aria-label="barra lateral">
                             
                <section className="tarjeta-mini perfil">
                  <div className="avatar">
                    <img src="/images/avatar.jpg" alt="Vianca" className="avatar-img" />
                  </div>
                  <h3>Vianca Nohemi Rubio Amarillas</h3>
                  <p>2-3 • Informatica</p>
                </section>
               
                <nav className="menu-mini tarjeta-mini" aria-label="menu secundarios">
                  <h4>Secciones</h4>
                  <ul>
                    <li>Inicio</li>
                    <li>Acerca</li>
                    <li>Contacto</li>
                  
                  </ul>
                </nav>
              </aside>
      
              <main className="contenedor" role="main">
                <Outlet />
              </main>
              
              <aside className="barra-derecha" aria-label="widgets">
                <section className="tarjeta-mini">
                  <h4>Updates</h4>
                  <p>¡Hola, amiguitos! Este sitio fue decorado con mucho cariño...</p>
                </section>
      
                <section className="tarjeta-mini">
                  <h4>Galería</h4>
                  {/* Lista de imágenes que están en public/images */}
                  <div className="thumbs">
                    {['gatitogalleta.jpg','gatitococinero.jpg','74ae62173dec25f54be5ea4436a52f54.jpg'].map((f, i) => (
                      <figure key={i} className="thumb">
                        <img src={`/images/${f}`} alt={`Galería ${i + 1}`} />
                      </figure>
                    ))}
                  </div>
                </section>
              </aside>
            </div>
      

      <footer className="pie" role="contentinfo">
        <p className="texto-pie"></p>
      </footer>
    </div>
  )
}