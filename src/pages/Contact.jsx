import React, { useState } from 'react';

const Contact = () => {
const [form,setForm]=useState({
    name:'',
    email:'',
    password:'',
    department:'',
    gender:''
});
const handleChange =(e)=>{
    const {name,value}=e.target;
    setForm((prev)=>({...prev,[name]:value
    }));
};
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(form);
    };
  return (
    <div>
        <h1>Form</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor="">Name:</label>
            <input type="text" name='name' placeholder='Enter your name' value={form.name} onChange={handleChange}/><br />
            <label htmlFor="">Password:</label>
            <input type="password" name='password' value={form.password} onChange={handleChange}/><br />
            <label htmlFor="">Department:</label>
            <input type="text" name='department' value={form.department} onChange={handleChange}/><br />
            <label htmlFor="">Gender</label><br />
            {/* <input type=""  name='gender' value={form.gender} onChange={handleChange}/><br /> */}
            <label htmlFor="">Male</label>
            <input type="radio" name="gender"/><br />
            <label htmlFor="">Female</label>
            <input type="radio" name="gender" /><br />
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default Contact