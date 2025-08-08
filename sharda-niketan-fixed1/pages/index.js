import { useEffect, useState } from 'react'
import Link from 'next/link'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Home() {
  const [students, setStudents] = useState([])

  useEffect(()=> {
    async function load() {
      try {
        const snap = await getDocs(collection(db, 'students'))
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }))
        setStudents(data)
      } catch (err) {
        console.error('Failed to load students', err)
        // fallback demo
        setStudents([{ id: 's1', name: 'Aarav Kumar', class: '1', roll: 1 }])
      }
    }
    load()
  }, [])

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div>
          <Link href="/admin"><a className="btn">Admin Panel</a></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Students</div>
          <div className="text-xl font-semibold mt-2">{students.length} records</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Teachers</div>
          <div className="text-xl font-semibold mt-2">—</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Reports</div>
          <div className="text-xl font-semibold mt-2">Generate</div>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Students</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {students.map(s=> (
            <div key={s.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{s.name}</div>
                <div className="text-sm text-gray-500">Class {s.class} — Roll {s.roll}</div>
              </div>
              <div className="flex gap-2">
                <Link href={`/report/${s.id}`}><a className="btn">Report</a></Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
