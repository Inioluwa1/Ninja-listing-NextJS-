'use client'

import React, {useEffect} from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function notFound() {
  const router = useRouter()

  useEffect(() => {
    console.log("Useffect run")
    setTimeout(() => {
      router.push('/')
    }, 3000)
  }, [])

  return (
    <div className="not-found">
      <h1> Oooops....... </h1>
      <h2> This page cannot be found </h2>
      <Link href='/'> Click to go back to the home page </Link>
    </div>
  )
}
