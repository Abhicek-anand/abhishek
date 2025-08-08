import Link from 'next/link'
export default function Reports() {
  // list students with links to individual printable cards
  const students = [{ id:'s1', name:'Aarav Kumar', class:'1', roll:1 }]
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <div className="grid gap-3">
        {students.map(s=> (
          <div key={s.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-500">Class {s.class}</div>
            </div>
            <Link href={`/report/${s.id}`}><a className="btn">Open</a></Link>
          </div>
        ))}
      </div>
    </div>
  )
}
