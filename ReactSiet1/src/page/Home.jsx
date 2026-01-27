import React from 'react'
import Parent from '../component/Parent'
import Profile from '../component/Profile'
import Form from '../hooks/Form'
import State from '../hooks/State'

const Home = () => {
  return (
    <div>
            <Profile name="Sowndarya" age={20} skills={["HTML","CSS","JS","JAVA","FIGMA"]}/>
            <Form/>
            <Parent/>
            <State/>
    </div>
  )
}

export default Home