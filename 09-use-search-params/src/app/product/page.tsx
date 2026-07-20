"use client";
import React from 'react'
import { useSearchParams } from "next/navigation";

const Product = () => {
    const searchParmas = useSearchParams()
    const id = searchParmas.get("id");
    const name = searchParmas.get("name")

  return (
    <div>
      <h1>ID: {id}</h1>
      <h1>Name: {name}</h1>
    </div>
  )
}

export default Product
