import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold text-primary mb-4">404</h1>
      <p className="mb-6 opacity-80">La page demandée n'existe pas.</p>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </div>
  )
}