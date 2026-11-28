import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { isAxiosError } from 'axios'
import type { Candidate } from '../types/candidate'
import { getCandidateById } from '../services/candidateService'
import './CandidateDetailPage.css'

const formatExperience = (years: number): string => {
  if (years === 0) {
    return 'Sin experiencia'
  }
  if (years === 1) {
    return '1 año de experiencia'
  }
  return `${years} años de experiencia`
}

export const CandidateDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const [candidate, setCandidate] = useState<Candidate | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadCandidate = async () => {
      if (!id) {
        setErrorMessage('El candidato que busca no existe.')
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setErrorMessage(null)
        const data = await getCandidateById(id)
        if (isMounted) {
          setCandidate(data)
        }
      } catch (err) {
        if (isMounted) {
          if (isAxiosError(err)) {
            const status = err.response?.status
            if (status === 400 || status === 404) {
              setErrorMessage('El candidato que busca no existe.')
            } else {
              setErrorMessage(
                'No se pudieron cargar los datos del candidato. Intente de nuevo más tarde.',
              )
            }
          } else {
            setErrorMessage(
              'No se pudieron cargar los datos del candidato. Intente de nuevo más tarde.',
            )
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadCandidate()

    return () => {
      isMounted = false
    }
  }, [id])

  return (
    <main className="candidate-detail-page">
      <div className="candidate-detail-container">
        <Link to="/candidates" className="candidate-detail-back-link">
          ← Volver a los candidatos
        </Link>

        {isLoading && (
          <p className="candidate-detail-loading">Cargando candidato...</p>
        )}

        {errorMessage && (
          <div className="candidate-detail-error">
            <p className="candidate-detail-error-message">{errorMessage}</p>
          </div>
        )}

        {!isLoading && !errorMessage && candidate && (
          <article className="candidate-detail-card">
            <header className="candidate-detail-header">
              <h2 className="candidate-detail-name">{candidate.name}</h2>
              <span className="candidate-detail-id">ID: #{candidate.id}</span>
            </header>

            <div className="candidate-detail-body">
              <div className="candidate-detail-field">
                <span className="candidate-detail-label">Ciudad:</span>
                <span className="candidate-detail-value">
                  📍 {candidate.city}
                </span>
              </div>

              <div className="candidate-detail-field">
                <span className="candidate-detail-label">
                  Correo electrónico:
                </span>
                <span className="candidate-detail-value">
                  ✉️ {candidate.email}
                </span>
              </div>

              <div className="candidate-detail-field">
                <span className="candidate-detail-label">Experiencia:</span>
                <span className="candidate-detail-value candidate-detail-experience">
                  💼 {formatExperience(candidate.experienceYears)}
                </span>
              </div>

              <div className="candidate-detail-skills-section">
                <span className="candidate-detail-label">Habilidades:</span>
                <div className="candidate-detail-skills">
                  {candidate.skills.length > 0 ? (
                    candidate.skills.map((skill) => (
                      <span key={skill} className="candidate-detail-skill-tag">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="candidate-detail-no-skills">
                      Sin habilidades registradas
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </main>
  )
}
