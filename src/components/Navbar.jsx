import Link from 'next/link'
import React from 'react'

export default function Navbar() {
    return (
        <div>
         <nav className="bg-white shadow-md px-3">
        <div className="max-w-7xl mx-auto px-6"></div>
        <div className="flex justify-between items-center px-8 h-6"></div>
        <div className="flex items-center space-x-8 ">
          <img src="https://www.loctechng.com/_next/image?url=%2Fimages%2Flogo.png&w=1200&q=75" alt="Logo" className=" relative left-4 h-8 w-auto"></img></div>
        <div className="flex space-x-6 text-gray-700 font-medium justify-end-safe">
          <Link href="/about" className="hover:text-gray-900 ">About Us</Link>
          <Link href="/Courses" className="hover:text-gray-900">Courses</Link>
          <Link href="Contact Us" className="hover:text-gray-900">Contact Us</Link>
          <Link href="/Blog" className="hover:text-gray-900">Blog</Link>
           <Link href="/Movie" className="hover:text-gray-900">Movie</Link>
           <Link href="/Audio" className="hover:text-gray-900">Audio</Link>
             <Link href="/register" className="hover:text-gray-900 ">register</Link>
          {/* <Link href="" className="text-green-800"> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" fill="currentColor" class="bi bi-whatsapp" viewBox="0 0 16 16">
            <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
          </svg></Link> */}
          <Link href="" className="relative bottom-4 px-4 py-2 border border-red-500 text-red-600 rounded-md hover:bg-red-600 hover:text-white font-medium">Log in</Link>
          <Link href="" className=" relative bottom-4 px-4 py-2 border border-red-500 bg-red-600 text-white rounded-md hover:bg-white hover:text-red-500">Get Started</Link>
        </div>
      </nav>

        </div>
    )
}
