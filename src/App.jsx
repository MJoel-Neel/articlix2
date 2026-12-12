// npm install @tanstack/react-query
/*
React Query simplifie les appels API.

- useQuery : récupérer des données (GET) avec cache automatique.
- useMutation : modifier des données (POST/PUT/DELETE).
- Gère loading, error et data sans useEffect + useState.
- Le cache peut être rafraîchi avec :
  queryClient.invalidateQueries(['users']);
Idéal pour gérer les données venant du serveur.
*/

import {
  BrowserRouter, Routes, Route,
  NavLink, Navigate, replace,
  Outlet
} from "react-router-dom";
import './App.css'
import { Single } from './pages/single'
import { Articles } from './pages/articles'

function App() {

  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Header />}>
      <Route path="" element={<Articles />} />
        <Route path="articles" element={<Articles />} />
        <Route path="articles/:id" element={<Single />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
}

function Header() {
  return <div className="w-full">
    <header className="w-full">
      <nav className="bg-base-content text-base-200 p-3">
        <NavLink
          className="font-bold text-lg"
          to="/">Articles</NavLink>
      </nav>
    </header>

    <div className="mt-10 mb-20 min-h-50 h-fit
    text-base-content bordered p-5 md:w-3/5 m-auto">
      <Outlet />
    </div>

    <footer className="bg-base-content text-base-200 p-3 w-full
    fixed bottom-0 left-0">I'am the foot of the page</footer>

  </div>

}


export default App
