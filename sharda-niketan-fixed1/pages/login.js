import { useState } from 'react'
import { auth } from '../lib/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'next/router'

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' })
  const [msg, setMsg] = useState('')
  const router = useRouter()

  async function submit(e) {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password)
      router.push('/')
    } catch (err) {
      setMsg(err.message)
    }
  }

  return (
    <div className="max-w-md bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Login</h2>
      <form onSubmit={submit} className="grid gap-2">
        <input required placeholder="Email" type="email" className="border p-2 rounded" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input required placeholder="Password" type="password" className="border p-2 rounded" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <div className="flex justify-end gap-2">
          <button className="btn" type="submit">Login</button>
        </div>
        {msg && <div className="text-sm text-red-600">{msg}</div>}
      </form>
    </div>
  )
}
