import { useState } from 'react'
import { auth, db } from '../lib/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

export default function RegisterTeacher() {
  const [form, setForm] = useState({ name:'', email:'', password:'', classes:'' })
  const [msg, setMsg] = useState('')

  async function submit(e) {
    e.preventDefault()
    try {
      // create auth user (email/password)
      const res = await createUserWithEmailAndPassword(auth, form.email, form.password)
      // create teacher doc with active: false (admin approval needed)
      await setDoc(doc(db, 'teachers', res.user.uid), {
        name: form.name,
        email: form.email,
        classes: form.classes.split(',').map(s=>s.trim()).filter(Boolean),
        active: false,
        createdAt: new Date()
      })
      setMsg('Registration submitted. Waiting for admin approval.')
    } catch (err) {
      setMsg(err.message)
    }
  }

  return (
    <div className="max-w-md bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Register as Teacher</h2>
      <form onSubmit={submit} className="grid gap-2">
        <input required placeholder="Name" className="border p-2 rounded" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input required placeholder="Email" type="email" className="border p-2 rounded" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input required placeholder="Password" type="password" className="border p-2 rounded" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <input placeholder="Classes (comma separated)" className="border p-2 rounded" value={form.classes} onChange={e=>setForm({...form, classes:e.target.value})} />
        <div className="flex justify-end gap-2">
          <button className="btn" type="submit">Register</button>
        </div>
        {msg && <div className="text-sm text-green-600">{msg}</div>}
      </form>
    </div>
  )
}
