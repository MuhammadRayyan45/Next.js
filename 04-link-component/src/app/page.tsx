import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div>
      <h1>home page</h1>
      <Link href="/about">Go to about</Link><br />
      <Link href="/contact">Go to Contact</Link>
    </div>
  )
}

export default page
