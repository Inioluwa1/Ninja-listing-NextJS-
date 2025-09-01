import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function NavBar() {
  return (
    <nav>
      <div className='logo'>
        <Image src="/logo.png" width={128} height={77} alt='Ninja Logo' />
      </div>
      <Link href='/'> Home </Link>
      <Link href='/about'> About </Link>
      <Link href='/listing'> Info </Link>
    </nav>
  )
}
