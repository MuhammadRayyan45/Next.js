import React from 'react'

const Posts = async() => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    const posts = await res.json()
  return (
    <div>
      {posts.slice(10, 20).map((posts: any) => (
        <h1 key= {posts.id}>{posts.title}</h1>
      ))}
    </div>
  )
}

export default Posts
