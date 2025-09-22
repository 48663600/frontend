import { useState } from 'react'
import { api, setToken } from '../api'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true); setError(null)
    try{
      const res = await api.login(email, password)
      setToken(res.access_token)
      navigate('/tasks')
    }catch(err:any){
      setError('Credenciales inválidas o servidor no disponible')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={onSubmit} className="row">
        <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="btn" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
        {error && <div style={{color:'var(--err)'}}>{error}</div>}
      </form>
      <hr />
      <div>¿No tienes cuenta? <Link to="/register">Regístrate</Link></div>
    </div>
  )
}
