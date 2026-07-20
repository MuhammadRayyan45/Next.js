"use client"

import React, { useEffect, useState } from 'react'

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect (() => {
     fetch("https://jsonplaceholder.typicode.com/posts")
     .then((res) => res.json())
     .then((data) => setPosts(data))
  }, [])
  return (
    <div>
      {posts.map((posts: any) => (
        <h1 key={posts.id}>{posts.title}</h1>
      ))}
    </div>
  )
}

export default Home
