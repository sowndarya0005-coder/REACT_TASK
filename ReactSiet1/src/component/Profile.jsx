import React from 'react'

const Profile = ({name,age,skills}) => { //also we can put Profile=(props).  Use {} for JS values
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

export default Profile