import { Route, Routes, Navigate, Link, useNavigate } from 'react-router-dom'
import LoginPage from './auth/LoginPage'
import RegisterPage from './auth/RegisterPage'
import TasksPage from './pages/TasksPage'
import ProtectedRoute from './components/ProtectedRoute'
import { clearToken, getToken } from './api'

export default function App() {
  const isAuth = !!getToken()
  return (
    <div className="container">
      <nav className="nav">
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <span style={{fontWeight:800}}>✅ Mini CRUD</span>
          <span className="badge">React + Nest + JWT</span>
        </div>
        <NavRight />
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to={isAuth ? '/tasks' : '/login'} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/tasks" element={<ProtectedRoute><TasksPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <div className="small">Hecho con ❤️ para tu examen. Modo móvil: abre DevTools (Ctrl+Shift+I) y presiona Toggle Device Toolbar.</div>
    </div>
  )
}

function NavRight(){
  const navigate = useNavigate()
  const isAuth = !!getToken()
  return (
    <div style={{display:'flex', gap:10, alignItems:'center'}}>
      <Link to="/tasks">Tareas</Link>
      {isAuth ? (
        <button className="btn" onClick={()=>{ clearToken(); navigate('/login'); }}>Salir</button>
      ) : (
        <div style={{display:'flex', gap:8}}>
          <Link to="/login">Entrar</Link>
          <Link to="/register">Registro</Link>
        </div>
      )}
    </div>
  )
}
