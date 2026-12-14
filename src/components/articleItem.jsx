import { useEffect, useRef, useState } from 'react'
import { useUpdateArticle } from '../hooks/useUpdateArticle'
import { useToast } from '../context/ToastContext'

export function ArticleItem({ article, handleArticleModification }) {
  const itemInputRef = useRef()
  const { mutate, isPending } = useUpdateArticle()
  const { showToast } = useToast()
  const [isWriting, setIsWriting] = useState(false)
  const [title, setTitle] = useState(article.title)

  useEffect(() => { setTitle(article.title) }, [article.title])

  useEffect(() => {
    if (isWriting) {
      itemInputRef.current?.select()
      itemInputRef.current?.focus()
    }
  }, [isWriting])

  const saveChange = () => {
    if (title === article.title) { setIsWriting(false); return }
    mutate(
      { id: article.id, payload: { ...article, title, date: new Date().toISOString() } },
      {
        onSuccess: () => {
          setIsWriting(false)
          showToast('Article enregistré avec succès.', 'success')
        },
        onError: () => showToast("Échec de l'enregistrement.", 'error'),
      }
    )
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') saveChange()
    if (e.key === 'Escape') {
      setIsWriting(false)
      setTitle(article.title)
    }
  }

  return (
    <tr>
      <td>{article.id}</td>
      <td>
        {isWriting ? (
          <label htmlFor="titleInput" className={`input input-bordered ${isPending ? 'opacity-60' : ''}`}>
            <input
              type="text"
              ref={itemInputRef}
              id="titleInput"
              value={title}
              disabled={isPending}
              onBlur={saveChange}
              onKeyDown={handleKeyDown}
              onChange={(e) => setTitle(e.target.value)}
            />
            {isPending ? <span className="loading loading-spinner loading-xs" /> : null}
          </label>
        ) : (
          <span
            className="cursor-text hover:text-primary"
            onDoubleClick={() => setIsWriting(true)}
            title="Double-cliquez pour modifier"
          >
            {title}
          </span>
        )}
      </td>
      <td className="text-xs opacity-70">{article.date}</td>
      <td>
        {article.status === 'publié'
          ? <span className="badge badge-success badge-outline">Publié</span>
          : <span className="badge badge-error badge-outline">Retiré</span>}
      </td>
      <td>
        <button
          className="btn btn-secondary btn-outline btn-sm"
          onClick={() => handleArticleModification(article.id)}
        >
          Modifier
        </button>
      </td>
    </tr>
  )
}