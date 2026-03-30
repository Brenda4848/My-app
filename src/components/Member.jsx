import { Public_Sans } from 'next/font/google'
import Image from 'next/image'
import page from '@/app/about/page'
import React from 'react'


export default function Member({name, role, image, bio}) {
  return (
    
    <div className="bg-white shadow-lg rounded-xl p-6 max-w-sm hover:shadow-2xl transition duration-300">
      <Image alt='profile' src={image} width={300} height={300} className='rounded-full w-30 h-30'/>
     
      <h1 className='text-xl font-bold text-center mt-4'>
         {name}
        </h1>
       <p className='text-teal-500 text-center font-medium'>
          {role}
         </p>
        <p className='text-pink-600 text-center font-medium mt-3'>
           {bio}
         </p>
     
    </div>
    
  );
};

    // <div className='bg-white shadow-lg rounded-xl p-6 max-w-sm hover:shadow-2xl transition duration-300'>
    //     <Image alt='' src={props.scr} width={300} height={300} className='rounded-full w-30 h-30'/>
    //     <h1 className='text-xl font-bold text-center mt-4'>
    //       {Name}
    //     </h1>
    //     <p className='text-teal-500 text-center font-medium'>
    //       {role}
    //     </p>
    //     <p className='text-pink-600 text-center font-medium mt-3'>
    //       {bio}
    //     </p>
    // </div>
  
