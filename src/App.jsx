import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Gate from './pages/Gate'
import Home from './pages/Home'
import About from './pages/About'
import Content from './pages/Content'
import Memory from './pages/Memory'
import You from './pages/You'

// Simple session-based auth check
function PrivateRoute({ children }) {
  const unlocked = sessionStorage.getItem('unlocked') === 'true'
  return unlocked ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Gate — no header */}
        <Route path="/" element={<Gate />} />

        {/* Protected routes — all have Header */}
        <Route path="/home" element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        } />
        <Route path="/about" element={
          <PrivateRoute>
            <Header active="about" />
            <About />
          </PrivateRoute>
        } />
        <Route path="/content" element={
          <PrivateRoute>
            <Header active="content" />
            <Content />
          </PrivateRoute>
        } />
        <Route path="/memory" element={
          <PrivateRoute>
            <Header active="content" />
            <Memory />
          </PrivateRoute>
        } />
        <Route path="/you" element={
          <PrivateRoute>
            <Header active="you" />
            <You />
          </PrivateRoute>
        } />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
