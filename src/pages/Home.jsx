import React from 'react'
// import State from '../Hooks/State'
// import Contact from './Contact'
import { Link } from 'react-router-dom'
//rafce
  const Home = () => {
    return (
      <div>
        <h1>Home</h1>
    <ul>
          <li>
    <Link to = "/state">UserState </Link>
          </li>
          <li>
    <Link to= "/contact">Contact form</Link>
          </li>
            <li>
    <Link to= "/effect">Effects</Link>
          </li>
    </ul>
      </div>
    )
  }

export default Home