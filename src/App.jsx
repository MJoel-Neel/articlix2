import { BrowserRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom'
import './App.css'
import { Single } from './pages/single'
import { Articles } from './pages/articles'
import { NotFound } from './pages/NotFound'
import { ThemeToggle } from './components/ThemeToggle'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Articles />} />
          <Route path="articles" element={<Articles />} />
          <Route path="articles/:id" element={<Single />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function Layout() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <header className="w-full">
        <nav className="bg-base-200 text-base-content px-4 py-3 flex items-center justify-between border-b border-base-300">
          <NavLink className="font-bold text-lg" to="/">Articlix</NavLink>
          <ThemeToggle />
        </nav>
      </header>

      <main className="flex-1 w-full px-4 py-6">
        <div className="mx-auto w-full md:w-4/5 max-w-5xl">
          <Outlet />
        </div>
      </main>

      <footer className="bg-base-200 text-base-content/70 px-4 py-3 text-sm text-center border-t border-base-300">
        Articlix &copy; {new Date().getFullYear()}
      </footer>
    </div>
  )
}

export default App