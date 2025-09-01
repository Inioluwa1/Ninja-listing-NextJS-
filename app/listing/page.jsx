import React from 'react'
import Link from 'next/link'
import styles from '@/assets/styles/Listing.module.css'

export default async function ListingPage() {
  const data = await fetch('https://jsonplaceholder.typicode.com/users')
  const ninjas = await data.json()

  return (
    <div>
      <h1 className={styles.title}> All Ninjas </h1>
      {ninjas.map((ninja) => (
        <Link href={`/listing/${ninja.id}`} key={ninja.id} > 
          <p className={styles.listing}> {ninja.name} </p>
        </Link>
      ))}
    </div>
  )
}
 