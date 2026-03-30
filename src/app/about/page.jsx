import Navbar from '@/components/Navbar'
import Member from '@/components/Member'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Counter from '@/components/Counter'
import Bulb from '@/components/Bulb'
import Dashboard from '../../components/Dashboard'

export default function page() {
  const team = [
    {
      name: "Brenda",
      role: "Frontend Developer",
      bio: "Loves playin football",
    },

    {
      name: "Brenda",
      role: "Fullstack Developer",
      bio: "Loves playin tennis",

    },
    {
      name: "Brenda",
      role: "Backend Developer",
      bio: "Loves going for walks",
    }
  ];
  return (

    <div>
      <div className="min-h-screen bg-teal-600 flex flex-wrap gap-6 justify-center items-center p-8">
        {team.map((member, index) => (
          <Member
            key={index}
            name={member.name}
            role={member.role}
            image={member.image}
            bio={member.bio}
          />
        ))}
        <Counter/>
        <Bulb/>
      </div>
    </div>
  )
}
