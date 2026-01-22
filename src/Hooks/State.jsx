// import Home from '../pages/Home'
// import React, { useState } from 'react';
import React, { useState } from "react";

const State = () => {
    const [count , setCount] = useState(0);//count initial value 0
  return (
    <div>
        <h1>UserState example</h1>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount(prev => prev+1)} >Increase</button>
    </div>
  )
}

export default State


