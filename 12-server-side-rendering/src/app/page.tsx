import React from 'react'

const Home = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts",
  {
    cache: "no-store"
  }
);
const posts = await res.json()
  return (
    <div>
      {posts.map((posts: any) => (
        <h2 key={posts.id}>{posts.title}</h2>
      ))}
    </div>
  )
}

export default Home
 