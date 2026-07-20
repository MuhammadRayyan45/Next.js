"use client"
import { log } from 'console'
import React from 'react'
import { useForm } from "react-hook-form"
import {z} from "zod"
import { zodResolver } from "@hookform/resolvers/zod";



const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email"),
});

const Home = () => {
  const {register, handleSubmit} = useForm({resolver: zodResolver(schema)})

  function onSubmit (data: any){
    console.log(data)
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input 
            {...register("name")}
            placeholder='Name'/>

            <br />
            <br />
            <input 
                {...register("email")}
                placeholder='Email' />

           <br />
           <button type='submit'>Submit</button>     
      </form>
    </div>
  )
}

export default Home
