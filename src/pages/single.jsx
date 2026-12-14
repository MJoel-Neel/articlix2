import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGetSingleArticles } from '../hooks/useGetArticles'
import { useUpdateArticle } from '../hooks/useUpdateArticle'
import { useToast } from '../context/ToastContext'

export function Single() {
  const id = parseInt(useParams().id || '0', 10)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const { data, error: queryError, isFetching, isError: isQueryError, isLoading } =
    useGetSingleArticles(id)

  const [article, setArticle] = useState(null)
  const { mutate, isPending, isError: isMutateError, error: mutateError } = useUpdateArticle()

  // Initialise uniquement quand l'id change (évite d'écraser une édition en cours)
  useEffect(() => {
    setArticle(null)
  }, [id])

  useEffect(() => {
    if (data && article === null) setArticle(data)
  }, [data, article])

  if (isLoading || isFetching) {
    return (
      <div className="text-center py-6">
        <span className="loading loading-spinner text-primary" /> Chargement de l'article…
      </div>
    )
  }

  if (isQueryError || isMutateError) {
    const error = mutateError || queryError
    return (
      <div className="alert alert-error text-center">
        <span>Nous avons rencontré une erreur.</span>
        <span className="text-sm opacity-80">
          {error?.message || error?.response?.data?.message || 'Erreur inconnue'}
        </span>
      </div>
    )
  }

  if (!data || !article) {
    return (
      <div className="alert alert-warning text-center">
        Aucun article trouvé pour cet identifiant.
      </div>
    )
  }

  const handleTitle = (value) => setArticle((a) => ({ ...a, title: value }))
  const handleBody = (value) => setArticle((a) => ({ ...a, body: value }))
  const handleStatus = (status) => setArticle((a) => ({ ...a, status }))

  const handleSave = () => {
    mutate(
      { id, payload: { ...article, date: new Date().toISOString() } },
      {
        onSuccess: () => {
          showToast('Article enregistré avec succès.', 'success')
          setTimeout(() => navigate('/articles'), 600)
        },
        onError: () => showToast("Échec de l'enregistrement.", 'error'),
      }
    )
  }

  return (
    <div>
      <p className="py-3 font-bold pl-3 bg-base-200 rounded-box w-full text-base-content">
        <span className="mr-3 opacity-50">#ID :</span> {article.id}
      </p>

      <div className="grid gap-4 grid-cols-1 my-4 md:grid-cols-2">
        <div>
          <label htmlFor="title" className="font-bold my-3 inline-block">Titre</label>
          <input
            type="text"
            id="title"
            value={article.title}
            className="input input-bordered pl-4 font-medium w-full"
            onChange={(e) => handleTitle(e.target.value)}
          />
        </div>

        <div>
          <span className="font-bold my-3 inline-block mr-3 md:block">Statut :</span>
          <label htmlFor="publie" className="mr-3">
            Publié
            <input
              type="radio"
              name="status"
              className="ml-2 radio radio-success"
              id="publie"
              checked={article.status === 'publié'}
              onChange={() => handleStatus('publié')}
            />
          </label>
          <label htmlFor="retire">
            Retiré
            <input
              type="radio"
              name="status"
              className="ml-2 radio radio-warning"
              id="retire"
              checked={article.status === 'retiré'}
              onChange={() => handleStatus('retiré')}
            />
          </label>
        </div>
      </div>

      <div>
        <label htmlFor="body" className="font-bold my-3 inline-block">Contenu</label>
        <textarea
          id="body"
          className="textarea textarea-bordered md:w-full min-h-40 py-3 pl-4 font-medium"
          value={article.body}
          onChange={(e) => handleBody(e.target.value)}
        />
      </div>

      <div className="my-10">
        <button
          className="btn btn-primary"
          onClick={handleSave}
          disabled={isPending}
        >
          {isPending ? <span className="loading loading-spinner" /> : null}
          {isPending ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}