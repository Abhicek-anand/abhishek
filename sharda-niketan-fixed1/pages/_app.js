import '../styles/globals.css'
import Header from '../components/Header'
import { useEffect, useState } from 'react'

function MyApp({ Component, pageProps }) {
  const [user, setUser] = useState(null)
  useEffect(()=> {
    // future: listen to firebase auth
  }, [])
  return (
    <>
      <Header user={user} />
      <main className="max-w-6xl mx-auto p-4">
        <Component {...pageProps} />
      </main>
    </>
  )
}

export default MyApp
