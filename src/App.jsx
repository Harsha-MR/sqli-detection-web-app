
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import SearchPage from './pages/Search/SearchPage.jsx'
import ReportsPage from './pages/Reports/ReportsPage.jsx'
import ProfilePage from './pages/Profile/ProfilePage.jsx'
import ImportPage from './pages/Admin/ImportPage.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="p-4 border-b bg-white flex gap-4">
        <Link to="/" className="text-blue-600">Home</Link>
        <Link to="/search" className="text-blue-600">Search</Link>
        <Link to="/reports" className="text-blue-600">Reports</Link>
        <Link to="/profile" className="text-blue-600">Profile</Link>
        <Link to="/admin/import" className="text-blue-600">Admin Import</Link>
      </nav>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin/import" element={<ImportPage />} />
        </Routes>
      </main>
    </div>
  )
}
