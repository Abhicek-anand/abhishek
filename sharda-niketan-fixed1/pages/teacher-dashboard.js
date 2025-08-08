import { useEffect, useState } from 'react'
import { auth, db } from '../lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, query, where, getDocs } from 'firebase/firestore'
import Link from 'next/link'

export default function TeacherDashboard() {
  const [user, setUser] = useState(null)
  const [students, setStudents] = useState([])

  useEffect(()=> {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) return setUser(null)
      setUser(u)
      // fetch students for teacher (demo: fetch all)
      const snap = await getDocs(collection(db, 'students'))
      setStudents(snap.docs.map(d=> ({ id: d.id, ...d.data() })))
    })
    return () => unsub()
  }, [])

  if (!user) return <div>Please <Link href="/login"><a className="text-blue-600">login</a></Link></div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>
      <div className="grid gap-3">
        {students.map(s=> (
          <div key={s.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-500">Class {s.class} — Roll {s.roll}</div>
            </div>
            <Link href={`/report/${s.id}`}><a className="btn">Report</a></Link>
          </div>
        ))}
      </div>
    </div>
  )
}
