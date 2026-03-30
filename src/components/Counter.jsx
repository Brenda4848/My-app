"use client"
import React, { useState } from 'react'

export default function Counter() {
    const [myNumber, setmyNumber] = useState(15)

    // function to handle addition
    const handleAddition = () =>{
        if (myNumber < 15) {
            setmyNumber (myNumber + 1)
        }

    }

    // handle substraction
    const handleSubstraction = () =>{
        if (myNumber > 0) {
             setmyNumber (myNumber - 1);
        }
    };

    // prevent the substraction from going below 0
    // create a state called availableQuantity state
    // give it a defult value if 15
    // when myNumber is equal to availableQuantity, it should stop adding.
  return (
    <div>
       <div className='w-50 bg-pink-300 py-3 text-white text-2xl font-bold rounded-md'>
        <button className='rounded-md px-4 py-3 bg-red-600 text-white items-center' onClick={handleSubstraction}>-</button>
        <p>{myNumber}</p>
          <button className='rounded-md px-4 py-3 bg-green-600 text-white' onClick={handleAddition}>+</button>
       </div> 
    </div>
  )
}
