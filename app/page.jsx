import React from 'react'
import Link from 'next/link'
import styles from '@/assets/styles/Home.module.css'

export default function HomePage() {
  return (
    <div>
      <h1 className={styles.title}> Welcome </h1>
      <p className={styles.text}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, numquam quia dolore, ex in molestias nesciunt laudantium architecto alias quibusdam error sit? Asperiores repudiandae praesentium necessitatibus reiciendis rerum saepe quia! </p>
      <p className={styles.text}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, numquam quia dolore, ex in molestias nesciunt laudantium architecto alias quibusdam error sit? Asperiores repudiandae praesentium necessitatibus reiciendis rerum saepe quia! </p>

      <Link href='/listing' className={styles.btn}> See Ninja Listing </Link>

    </div>
  )
}
