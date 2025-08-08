import { useEffect, useState } from 'react'
import { db, storage } from '../lib/firebase'
import { collection, getDocs, doc, updateDoc, addDoc } from 'firebase/firestore'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'

export default function Admin() {
  const [teachers, setTeachers] = useState([])
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ name:'', class:'', roll:'', dob:'', extra:'' })
  const [photoFile, setPhotoFile] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(()=> {
    async function load() {
      try {
        const tSnap = await getDocs(collection(db, 'teachers'))
        setTeachers(tSnap.docs.map(d=> ({ id: d.id, ...d.data() })))

        const sSnap = await getDocs(collection(db, 'students'))
        setStudents(sSnap.docs.map(d=> ({ id: d.id, ...d.data() })))
      } catch (err) {
        console.error(err)
        // fallback demo
        setTeachers([{ id:'t1', name:'Raj', email:'raj@example.com', active:false }])
        setStudents([{ id:'s1', name:'Aarav Kumar', class:'1', roll:1 }])
      }
    }
    load()
  }, [])

  async function approveTeacher(t) {
    try {
      await updateDoc(doc(db, 'teachers', t.id), { active: true, approvedAt: new Date() })
      setTeachers(prev => prev.map(x => x.id === t.id ? { ...x, active:true } : x))
    } catch (err) {
      alert('Failed to approve: ' + err.message)
    }
  }

  async function createStudent(e) {
    e.preventDefault()
    setLoading(true)
    try {
      let photoURL = ''
      if (photoFile) {
        const storageRef = ref(storage, `students/${Date.now()}_${photoFile.name}`)
        const uploadTask = await uploadBytesResumable(storageRef, photoFile)
        photoURL = await getDownloadURL(uploadTask.ref)
      }
      const docRef = await addDoc(collection(db, 'students'), {
        name: form.name,
        class: form.class,
        roll: Number(form.roll),
        dob: form.dob,
        extra: form.extra,
        photo: photoURL,
        createdAt: new Date()
      })
      setStudents(prev => [...prev, { id: docRef.id, name: form.name, class: form.class, roll: form.roll, photo: photoURL }])
      setForm({ name:'', class:'', roll:'', dob:'', extra:'' })
      setPhotoFile(null)
      alert('Student created')
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

      <section className="mb-6">
        <h3 className="text-lg font-semibold">Pending Teacher Approvals</h3>
        <div className="mt-3 grid gap-3">
          {teachers.filter(t=>!t.active).map(t=> (
            <div key={t.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-500">{t.email}</div>
              </div>
              <div>
                <button className="btn" onClick={()=>approveTeacher(t)}>Approve</button>
              </div>
            </div>
          ))}
          {teachers.filter(t=>!t.active).length === 0 && <div className="text-sm text-gray-500">No pending approvals</div>}
        </div>
      </section>

      <section className="mb-6">
        <h3 className="text-lg font-semibold">Create Student</h3>
        <form onSubmit={createStudent} className="bg-white p-4 rounded shadow max-w-md grid gap-2">
          <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="border p-2 rounded" />
          <input required placeholder="Class" value={form.class} onChange={e=>setForm({...form, class:e.target.value})} className="border p-2 rounded" />
          <input required placeholder="Roll" value={form.roll} onChange={e=>setForm({...form, roll:e.target.value})} className="border p-2 rounded" />
          <input placeholder="DOB (YYYY-MM-DD)" value={form.dob} onChange={e=>setForm({...form, dob:e.target.value})} className="border p-2 rounded" />
          <textarea placeholder="Notes" value={form.extra} onChange={e=>setForm({...form, extra:e.target.value})} className="border p-2 rounded" />
          <div className="flex items-center gap-2">
            <input type="file" accept="image/*" onChange={e=>setPhotoFile(e.target.files[0])} />
            <div className="flex-1 text-sm text-gray-500">Upload student photo (optional)</div>
          </div>
          <div className="flex justify-end gap-2">
            <button className="btn" type="submit" disabled={loading}>{loading? 'Saving...' : 'Create'}</button>
          </div>
        </form>
      </section>

      <section>
        <h3 className="text-lg font-semibold">Students</h3>
        <div className="mt-3 grid gap-3">
          {students.map(s=> (
            <div key={s.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{s.name}</div>
                <div className="text-sm text-gray-500">Class {s.class} — Roll {s.roll}</div>
              </div>
              <div>
                {s.photo ? <a className="text-sm underline" href={s.photo} target="_blank" rel="noreferrer">View photo</a> : <span className="text-sm text-gray-500">No photo</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
