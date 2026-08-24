import { useEffect } from 'react'
import Header from './components/Header'
import { ToastProvider } from './components/Toast'
import StaffListPage from './pages/StaffListPage'
import StaffDetailPage from './pages/StaffDetailPage'
import StaffFormPage from './pages/StaffFormPage'
import { useHashRoute } from './hooks/useHashRoute'

function NotFound() {
  return (
    <main className="container page">
      <div className="state-panel">
        <span className="state-panel__icon">404</span>
        <h2>Page not found</h2>
        <p>The page you are looking for does not exist.</p>
        <a href="#/" className="btn btn--primary">Go to directory</a>
      </div>
    </main>
  )
}

function CurrentPage({ segments }) {
  const [first, second, third] = segments

  if (!first) return <StaffListPage />
  if (first === 'staff' && second && !third) return <StaffDetailPage key={second} id={second} />
  if (first === 'staff' && second && third === 'edit') {
    return <StaffFormPage key={`edit-${second}`} id={second} />
  }
  if (first === 'create' && !second) return <StaffFormPage key="create" />

  return <NotFound />
}

export default function App() {
  const route = useHashRoute()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [route.path])

  return (
    <ToastProvider>
      <div className="app-shell">
        <Header path={route.path} />
        <CurrentPage segments={route.segments} />
        <footer className="site-footer">
          <p>HotelStaff — keep your team organised.</p>
        </footer>
      </div>
    </ToastProvider>
  )
}
