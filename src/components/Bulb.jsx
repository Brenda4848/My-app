"use client"
import React, { useState } from 'react'

export default function Bulb() {
    const [loggedIn, setloggedIn] = useState(false)
    const [isOn, setIsOn] = useState(false)
    const handleLogin = () => {
        //if (loggedIn){
        // setLoggedIn (false)}
        //else{
        // setLoggedIn (true)}
        setloggedIn(!loggedIn)
    }

    const handleBuld = () =>{
        setIsOn(!isOn)
    }
  return (
    <div className='w-screen flex justify-center items-center flex-col'>
        <div className={`w-20 h-20 ${isOn ? ' bg-gray-500' : 'bg-yellow-500'} rounded-br-full transform rotate-220 not-even:mb-4`}></div>
        <div onClick={handleBuld} className={`w-20 h-7 rounded-2xl flex items-center ${isOn ? 'justify-end bg-gray-500' : 'justify-start bg-green-600'}`}>
            {isOn && (<p>Off</p>)}
            <div className='w-5 h-6 rounded-full bg-black'></div>
            {!isOn && <p>On</p>}
        </div>
        {
            loggedIn ? (<h2 className='text-xl font-semibold'>welcome</h2>) : (<h1 className='text-2xl mt-5 font-bold mb-4'>Login</h1>)
        }
        <button onClick={handleLogin} className={`${loggedIn? 'bg-red-600' : 'bg-green-600'} text-white px-3 py-2 rounded-lg`}>{loggedIn ? "Log out" :"Login"}</button>
    </div>
  )
}
