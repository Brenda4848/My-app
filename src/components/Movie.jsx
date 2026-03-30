"use client"
import Image from 'next/image';
import React, { useEffect, useState } from 'react'

export default function Movie() {
    const [movies, setMovies] = useState()
    const url = 'https://imdb-top-100-movies.p.rapidapi.com/'

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': process.env.NEXT_PUBLIC_API_KEY,
            'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };

    const getMovies = async () => {
        try {
            const response = await fetch(url, options);
            const result = await response.json();
            console.log(result)
            setMovies(result)

        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(()=>{
        getMovies()
    },[])

    return (
        <div className='h-screen w-screen bg-black/50 grid grid-cols-4 gap-4 p-4 overflow-y-scroll'>
         {movies ? movies.map(movies =>(
         <div className='w-50 group' key={movies.id}>
            <Image width={500} height={600} src={movies.image} alt='movie poster' className='w-50 h-50'/>
            <div className='hidden bg-gray-700 w-50 h-60 rounded-lg p-4 group-hover:flex flex-col gap-3'>
                <h2>{movies.title}</h2>
                <p>{movies.duration}</p>
                <p>{movies.genre}</p>
                <p>{movies.description.slice(0,30)}...Read more</p>
                <small>{movies.year}</small>
            </div>
         </div>
         )) : <p className='text-white text-2xl'>Loading...</p>} 
        </div>
    )
};