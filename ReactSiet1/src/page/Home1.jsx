import React from 'react'
import Parent from '../component/Parent'
import Profile from '../component/Profile'
import Form from '../hooks/Form'
import State from '../hooks/State'
import Reducer from '../hooks/Reducer'
import { userContext } from '../App'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Home1 = () => {
  const[user,setUser]=useState("Sowndarya")
  return (
    <div>
      <userContext.Provider value={user}>
          <Profile age={20} skills={["HTML","CSS","JS","JAVA","FIGMA"]}/>
      </userContext.Provider>

      <Link to={"/form"}>Form</Link><br />
      <Link to={"/state"}>UseStateExample</Link><br />
      <Link to={"/reducer"}>UseReducerExample</Link><br /><br />

            
            {/* <Form/> */}
            <Parent/>
            {/* <State/> */}
            {/* <Reducer/> */}
    </div>
  )
}

export default Home1