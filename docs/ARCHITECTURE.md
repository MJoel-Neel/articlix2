# Architecture

## Arborescence
src/
├── api/ # Accès aux données (axios + logique article)
├── components/ # Composants réutilisables (ArticleItem, ThemeToggle…)
├── context/ # ToastProvider (toasts globaux)
├── hooks/ # Hooks React Query et utilitaires (useDebounce)
├── pages/ # Pages (Articles, Single, NotFound)
├── App.jsx # Routage + layout
├── App.css # Thème DaisyUI
└── main.jsx # Point d'entrée (QueryClient + ToastProvider)



## Flux de données
1. `pages/articles.jsx` appelle `useGetAllArticles` (React Query).
2. `hooks/useGetArticles.js` → `api/article.js` → axios → JSONPlaceholder.
3. `api/article.js` fusionne les données API avec les overrides `localStorage`.
4. Les mutations passent par `useUpdateArticle` qui invalide `['posts']`.

## Thème
Défini dans `src/App.css` via deux thèmes DaisyUI (`articlix`, `articlix-dark`).
Le choix est persisté dans `localStorage` (clé `articlix-theme`).

## Persistance
Les modifications sont stockées dans `localStorage` (clé `articlix-overrides`),
fusionnées par-dessus les données API au chargement.