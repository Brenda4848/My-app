"use client"
import React, { useState } from 'react'

export default function page() {
    const [formData, setFormData]=useState({
        username:'',
        email:''
    })

    const [errors, SetErrors]=useState('')

    const handleOnchange=(e)=>{
        const {name, value}=e.target
        setFormData({...formData, [name]:value})
    }

    const validate=()=>{
        let newErrors={}

         if(!formData.username){
            newErrors.username="please fill in username"
        }

        if(!formData.email){
            newErrors.email="please fill in email"
        }
        return newErrors
    }

    const handleSubmit=(e)=>{
        //prevent from default submission 
        e.preventDefault()
        const validationErrors=validate()
        if(Object.keys(validationErrors).length==0)
            // object .value(validationErrors).length==0
        // no error, submit the form
        SetErrors('')

        else{
            SetErrors(validationErrors)
            console.log(errors)
        }
    }
  return (
    <div>
        <form className='flex flex-col w-300' onSubmit={handleSubmit}>
            <label>Username</label>
            <input type="text" className='border border-gray-400' 
            name='username'
            onChange={handleOnchange}/>
              {errors.email &&(<p className='text-red-500 font-mono font-semibold'>{errors.username}</p>)}
       
       <label>Email</label>
       <input type="email"
       className='border border-gray-400' 
       name='email'
       onChange={handleOnchange}/>

       {errors.email &&(<p className='text-red-500 font-mono font-semibold'>{errors.email}</p>)}

       <button type='submit' style={{backgroundColor:"green", marginTop:"10px"}}Submit></button>
        </form>
      
    </div>
  )
}
