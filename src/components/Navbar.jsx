import { Link, NavLink } from 'react-router-dom'

// NavLink es como <Link>, pero agrega la clase "active" al link de la ruta actual
function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo">
        Mis Series
      </Link>

      <nav>
        <ul className="navbar__links">
          <li>
            {/* "end" hace que "/" solo quede activo en la portada exacta */}
            <NavLink to="/" end>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/series" end>
              Series
            </NavLink>
          </li>
          <li>
            <NavLink to="/series/nueva">Agregar serie</NavLink>
          </li>
          <li>
            <NavLink to="/contacto">Contacto</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
