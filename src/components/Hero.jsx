"use client"
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
export default function Hero() {

   const [songs, setSongs] = useState([])
  
      const url = 'https://audiomack-scraper.p.rapidapi.com/audiomack/charts/albums?page=1';
  
      const options = {
          method: 'GET',
          headers: {
              'x-rapidapi-key': process.env.NEXT_PUBLIC_API_KEY,
              'x-rapidapi-host': 'audiomack-scraper.p.rapidapi.com',
              'Content-Type': 'application/json'
          }
      };
      
        const getSongs = async () => {
  
          try {
              const response = await fetch(url, options);
              const data = await response.json();
              console.log(data);
              setSongs(data.results)
  
             
          }
          catch (error) {
              console.error(error.message);
          }
      }
  
          useEffect(() => {
              getSongs()
  
          }, [])
  return (
    <div>
      <section className="relative bg-[#0f172a] text-white overflow-hidden">
        <div className="absolute inset-0  from-black via-[#0f172a] to-[#1e293b] opacity-90"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center">


          <div className="w-full lg:w-1/2 relative h-400px lg:h-500px">

            <img
              src="https://i.audiomack.com/banner@2x.webp?width=1332"
              alt="app"
              className="absolute w-50 lg:w-60 rotate-[-15deg] left-0 top-10 shadow-2xl"
            />

            <img
              src="https://i.audiomack.com/banner@2x.webp?width=1332"
              alt="app"
              className="absolute w-52 lg:w-64 rotate-[5deg] left-24 top-0 shadow-2xl"
            />

            <img
              src="https://i.audiomack.com/banner@2x.webp?width=1332"
              alt="app"
              className="absolute w-52 lg:w-60 rotate left-48 top-16 shadow-5xl"
            />
          </div>

          <div className="w-full lg:w-1/2 mt-10 lg:mt-0 text-center lg:text-left">

            <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
              The music platform{" "}
              <span className="text-orange-400">
                empowering artists.
              </span>
            </h1>

            <p className="mt-4 text-gray-300 max-w-md mx-auto lg:mx-0">
              Audiomack is an artist-first music platform that helps musicians
              reach and engage fans across the world.
            </p>

            <button className="mt-6 bg-orange-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-orange-500 transition">
              Upload your music for FREE
            </button>
          </div>
        </div>
      </section>

      <h1 className='text-3xl text-white bg-black font-bold'>TRENDING ALBUMS</h1>
      <div className=' bg-black/50 grid grid-cols-5 gap-2 p-4 overflow-y-scroll'>


        {songs.length > 0 ? (
          songs.map((song) => (
            <div className="w-50 group" key={song.id}>
              <Image
                src={song.image}
                width={300}
                height={300}
                alt={song.title}
                className="w-50 h-50"
              />

              <div className=" text-white bg-gray-700 w-50 h-30 rounded-lg p-4 hover:flex flex-col gap-3">
                <h2>{song.title}</h2>
                <p>{song.artist}</p>
                <small>{song.duration}</small>
              </div>
            </div>
          ))
        ) : (
          <p className="text-white text-2xl">Loading...</p>
        )}
      </div>
    </div>
  )
}
