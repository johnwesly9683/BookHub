import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './components/LoginPage'
import HomeRoute from './components/HomeRoute'
import BookShelvesRoute from './components/BookShelvesRoute'
import BookItemDetails from './components/BookItemDetails'
import ProtectedRoute from './components/ProtectedRoute'
import PageNotFoundComponent from './components/PageNotFoundComponent'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/login" element={<LoginPage />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route exact path="/" element={<HomeRoute />} />
          <Route exact path="/shelf" element={<BookShelvesRoute />} />
          <Route exact path="/books/:id" element={<BookItemDetails />} />
        </Route>

        {/* Not Found Routes */}
        <Route exact path="/not-found" element={<PageNotFoundComponent />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
