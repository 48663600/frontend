import { useEffect, useState } from 'react'
import { api } from '../api'

type Task = {
  id: number
  title: string
  description?: string
  done: boolean
  createdAt: string
}

export default function TasksPage(){
  const [items, setItems] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load(){
    setLoading(true); setError(null)
    try{
      const data = await api.tasksList()
      setItems(data)
    }catch(err:any){
      setError('No se pudieron cargar las tareas')
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{ load() }, [])

  async function createTask(e: React.FormEvent){
    e.preventDefault()
    if(!title.trim()) return
    const res = await api.tasksCreate({ title, description: description || undefined })
    setItems(prev=>[res, ...prev])
    setTitle(''); setDescription('')
  }

  async function toggleDone(task: Task){
    const res = await api.tasksUpdate(task.id, { done: !task.done })
    setItems(prev => prev.map(it=> it.id===task.id ? res : it))
  }

  async function remove(task: Task){
    await api.tasksDelete(task.id)
    setItems(prev => prev.filter(it=> it.id !== task.id))
  }

  return (
    <div className="card">
      <h2>Tareas</h2>
      <form onSubmit={createTask} className="row">
        <input placeholder="Título" value={title} onChange={e=>setTitle(e.target.value)} required />
        <textarea placeholder="Descripción (opcional)" value={description} onChange={e=>setDescription(e.target.value)} />
        <button className="btn">Crear</button>
      </form>

      <hr />

      {loading && <div>Cargando...</div>}
      {error && <div style={{color:'var(--err)'}}>{error}</div>}
      {!loading && items.length === 0 && <div className="empty">No hay tareas aún. ¡Crea la primera! 📝</div>}

      <div>
        {items.map(t => (
          <div key={t.id} className={"task " + (t.done ? "done" : "")}>
            <input type="checkbox" checked={t.done} onChange={()=>toggleDone(t)} />
            <div>
              <div style={{fontWeight:600}}>{t.title}</div>
              {t.description && <div className="small">{t.description}</div>}
            </div>
            <div style={{display:'flex', gap:8}}>
              <button onClick={()=>remove(t)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
