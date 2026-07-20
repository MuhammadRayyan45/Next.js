import React from 'react'

 const Users =async ({params,}:{params: Promise<{username:string}>}) => {
    const {username} = await params
  return (
    <div>
        
      <h1>Users: {username}</h1>
    </div>
  )
}

export default Users
