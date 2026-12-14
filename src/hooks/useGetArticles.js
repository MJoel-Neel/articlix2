import { useQuery } from '@tanstack/react-query'
import { getAllArticles, getArticleByID } from '../api/article'

export function useGetAllArticles({ status, search, limit, page }) {
  return useQuery({
    queryKey: ['posts', status, search, limit, page],
    queryFn: () => getAllArticles({ status, search, limit, page }),
    staleTime: 1000 * 60,
  })
}

export function useGetSingleArticles(id) {
  return useQuery({
    queryKey: ['posts', 'single', id],
    queryFn: () => getArticleByID(id),
    enabled: id > 0,
    staleTime: 1000 * 60,
  })
}