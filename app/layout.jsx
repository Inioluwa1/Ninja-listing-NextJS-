import React from 'react'
import '@/assets/styles/global.css'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'

export const metadata = {
  title: "NetNinja listing| Find whoever you wish"
}


export default function Mainlayout({children}) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main> {children} </main>
        <Footer/>
      </body>
    </html>
  )
}
