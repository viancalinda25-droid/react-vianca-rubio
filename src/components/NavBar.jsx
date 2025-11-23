import { NavLink } from "react-router-dom";

export default function NavBar() {
  const claseActiva = ({ isActive }) => (isActive ? "enlace enlace-activo" : "enlace");
  return (
    <nav className="navegacion">
      <div className="marca">Blog • De • Vianca</div>
      <ul className="lista-navegacion">
        <li><NavLink to="/" end className={claseActiva}>Inicio</NavLink></li>
        <li><NavLink to="/about" className={claseActiva}>Acerca</NavLink></li>
        <li><NavLink to="/contact" className={claseActiva}>Contacto</NavLink></li>
      </ul>
    </nav>
  )
}
