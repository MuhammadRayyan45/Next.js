"use client";
import React from 'react'
import { useRouter } from 'next/navigation';

const Home = () => {
  const router = useRouter();
  return (
    <div>
     <button onClick={()=> router.push("/about")}>Go to about</button>
     <button onClick={()=> router.push("/contact")}>Go to contact</button>
          <button onClick={()=> router.back()}>Go back</button>
          <button onClick={()=> router.forward()}>Go forward</button>
          <button onClick={()=> router.refresh()}>referesh</button>
    </div>
  )
}

export default Home
