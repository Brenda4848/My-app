import Image from 'next/image'
import React from 'react'

export default function Profile(props) {
  //export default 
  
  console.log(`this is the props`, props)
  return (
    <div className=' py-3 px-4 bg-stone-400 boder boder-gray-600'>
      <Image alt='' src={props.scr} width={300} height={300} className='w-30 h-30 rounded-full'/>

      <div>
        <p>Name:{props.name}</p>
        <p> Role:{props.role}</p>
        <p>Phone:{props.phone}</p>
        <p>Fun fact:{props.fun}</p>
      </div>
    </div>
  )
}
