import React from 'react'

export default async function page({params}) {
  const data = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
  const ninja = await data.json()

  return (
    <div>
      <h1> {ninja.name} </h1>
      <p> {ninja.email} </p>
      <p> {ninja.phone} </p>
      <p> {ninja.website} </p>
      <p> {ninja.company.name} | {ninja.company.catchPhrase} </p>
    </div>
  )
}
 