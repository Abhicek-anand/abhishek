import { useRouter } from 'next/router'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../lib/firebase'

export default function Report() {
  const router = useRouter()
  const { id } = router.query
  const [student, setStudent] = useState(null)

  useEffect(()=> {
    async function load() {
      if (!id) return
      try {
        const ref = doc(db, 'students', id)
        const snap = await getDoc(ref)
        if (snap.exists()) setStudent({ id: snap.id, ...snap.data() })
      } catch (err) {
        console.error('Failed to load student', err)
      }
    }
    load()
  }, [id])

  return (
    <div className="bg-white p-6 rounded shadow print:p-0 print:rounded-none">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="logo" width={80} height={80} />
          <div>
            <div className="text-xl font-bold">Sharda Niketan</div>
            <div className="text-sm text-gray-500">Student Report Card</div>
          </div>
        </div>
        <div>
          <button className="btn" onClick={()=> window.print()}>Print</button>
        </div>
      </div>

      {!student && <div>Loading...</div>}

      {student && (
        <div className="flex gap-6">
          <div className="w-28 h-28 bg-gray-100 rounded overflow-hidden">
            {student.photo ? <img src={student.photo} alt="photo" className="w-full h-full object-cover"/> : <div className="text-xs text-gray-400 p-2">No photo</div>}
          </div>
          <div className="flex-1">
            <div><strong>Name:</strong> {student.name}</div>
            <div><strong>Class:</strong> {student.class}</div>
            <div><strong>Roll:</strong> {student.roll}</div>
            <div><strong>DOB:</strong> {student.dob}</div>
            <div><strong>Notes:</strong> {student.extra}</div>
          </div>
        </div>
      )}
    </div>
  )
}
