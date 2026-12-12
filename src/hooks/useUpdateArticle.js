import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateArticle } from '../api/article'

export function useUpdateArticle() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, payload }) => updateArticle(id, payload),
        onSuccess: (updatedArticle) => {

            // Met à jour toutes les queries "posts"
            queryClient.invalidateQueries(['posts'])

            // Met à jour la liste localement
            queryClient.setQueryData(['posts', null, null, 100, 1], old => {
                if (!old) return old

                return {
                    ...old,
                    data: old.data.map(post =>
                        post.id === updatedArticle.id ? updatedArticle : post
                    )
                }
            })
        }
    })
}