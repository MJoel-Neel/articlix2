import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetAllArticles } from '../hooks/useGetArticles'
import { ArticleItem } from '../components/articleItem'
import { useDebounce } from '../hooks/useDebounce'

const LIMIT_PER_PAGE = 10

export function Articles() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState(null)
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  const debouncedSearch = useDebounce(search, 300)

  const { isLoading, isFetching, isError, error, data, refetch } = useGetAllArticles({
    status: filterStatus,
    search: debouncedSearch,
    limit: LIMIT_PER_PAGE,
    page,
  })

  const posts = data?.validPosts || []
  const totalPages = data?.totalPages || 1

  useEffect(() => { setPage(1) }, [filterStatus, debouncedSearch])

  const handleArticleModification = (id) => navigate(`articles/${id}`)

  if (isError) {
    return (
      <div className="alert alert-error">
        <span>Erreur lors du chargement des articles.</span>
        <span className="text-sm opacity-80">
          {error?.message || error?.response?.data?.message || 'Erreur inconnue'}
        </span>
        <button className="btn btn-sm btn-outline" onClick={() => refetch()}>Réessayer</button>
      </div>
    )
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-4">Liste des articles</h2>

      <div className="my-4 grid gap-3 grid-cols-1 md:grid-cols-2">
        <label htmlFor="searchInput" className="floating-label">
          <input
            autoFocus
            type="text"
            id="searchInput"
            value={search}
            placeholder="Rechercher un titre…"
            className="input input-bordered w-full"
            onChange={(e) => setSearch(e.target.value)}
          />
          <span>Rechercher un titre…</span>
        </label>

        <select
          className="select select-bordered"
          value={filterStatus || ''}
          onChange={(e) => setFilterStatus(e.target.value || null)}
        >
          <option value="">Tous les statuts</option>
          <option value="publié">Publié</option>
          <option value="retiré">Retiré</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center py-8">
          <span className="loading loading-spinner text-primary" /> Chargement des articles…
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr className="text-center">
                  <th>ID</th>
                  <th>Titre</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {posts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6 opacity-70">
                      Aucun article trouvé.
                    </td>
                  </tr>
                ) : (
                  posts.map((item) => (
                    <ArticleItem
                      key={item.id}
                      article={item}
                      handleArticleModification={handleArticleModification}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-end gap-3">
            <span className="text-sm opacity-70">Page {page} / {totalPages}</span>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || isFetching}
            >
              Précédente
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || isFetching}
            >
              Suivante
            </button>
          </div>
        </>
      )}
    </div>
  )
}