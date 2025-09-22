import { useState } from 'react'
import { api, setToken } from '../api'
import { Link, useNavigate } from 'react-router-dom'

export default function RegisterPage(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true); setError(null)
    try{
      const res = await api.register(email, password)
      setToken(res.access_token)
      navigate('/tasks')
    }catch(err:any){
      setError('No se pudo registrar. ¿Email ya usado?')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Registro</h2>
      <form onSubmit={onSubmit} className="row">
        <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Contraseña (mín. 6)" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="btn" disabled={loading}>{loading ? 'Creando...' : 'Crear cuenta'}</button>
        {error && <div style={{color:'var(--err)'}}>{error}</div>}
      </form>
      <hr />
      <div>¿Ya tienes cuenta? <Link to="/login">Entrar</Link></div>
    </div>
  )
}
