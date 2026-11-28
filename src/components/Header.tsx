import { Link, NavLink } from 'react-router'
import './Header.css'

export const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/candidates" className="header-brand">
          <span className="header-logo-badge">T</span>
          <h1 className="header-title">TalentHub</h1>
        </Link>
        <nav className="header-nav">
          <NavLink
            to="/candidates"
            className={({ isActive }) =>
              `header-nav-link ${isActive ? 'header-nav-link-active' : ''}`
            }
          >
            Candidatos
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
