"use client";

import React from "react";
import { useRouter } from "next/navigation";

const Contact = () => {
  const router = useRouter();

  return (
    <div>
      <h1>This is contact page</h1>
      <button onClick={() => router.refresh()}>  Refresh
      </button>
    <button onClick={()=> router.back()}>Go back</button>
      
    </div>
  );
};

export default Contact;