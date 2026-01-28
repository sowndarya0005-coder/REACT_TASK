import React from 'react';
import { userContext } from '../App';
import { useContext } from 'react';

const Profile = ({age,skills}) => { //also we can put Profile=(props).  Use {} for JS values
  const name=useContext(userContext);
  
  return (                      // Hi I am {props.name}  before destructure
    <div>
        <h1>Hi I am {name} {age} years old</h1>  
        <ul>
            {skills.map((i)=>(
                 <li>{i}</li>
            ))}
        </ul>
    </div>
  )
}

export default Profile;