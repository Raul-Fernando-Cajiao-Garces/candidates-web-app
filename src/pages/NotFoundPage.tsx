import { Link } from 'react-router'
import './NotFoundPage.css'

export const NotFoundPage = () => {
  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <span className="not-found-code">404</span>
        <h2 className="not-found-title">Página no encontrada</h2>
        <p className="not-found-description">
          La ruta que intenta consultar no existe o ha sido movida.
        </p>
        <Link to="/candidates" className="not-found-link">
          ← Volver a los candidatos
        </Link>
      </div>
    </main>
  )
}
