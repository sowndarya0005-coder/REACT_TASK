import React from 'react'
import { useState,useEffect } from 'react'

const State = () => {
    const [count,setCount]=useState(0);
    const [like,setLike] =useState(0);

    useEffect(()=>{
      console.log("from useEffect");
    })
  return (
    <div>
    <h1>UserState example</h1>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount(count+1)}>👍</button>
        <button onClick={()=>setCount(count-1)}>👎</button>
        <h3>Like:{like}</h3>
        <button onClick={()=>setLike(like+1)}>Increment</button>


    </div>
  )
}

export default State