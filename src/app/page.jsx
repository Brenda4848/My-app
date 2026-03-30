import Navbar from "@/components/Navbar";
import Profile from "@/components/Profile";
import Image from "next/image";

export default function Home() {
  return (
    <>

      <div className="text-center bg-purple-800 py-30 ml-10.5 rounded-md w-200">
        <h1 className="text-white text-5xl">My Five Favorite Hobbies</h1>
        <ul className="ml-8 text-2xl text-amber-500">
          <li>Swimming</li>
          <li>Playin Tennis</li>
          <li>Sleeping</li>
          <li>Playin Piano</li>
          <li>Walkin Outdoors</li>
        </ul>
      </div>
      <div className="flex gap-5">
        <Profile name='Obed' role='Instructor' phone='05099673182' fun='' scr='/image2751ecc0-85bf-4e.png' />
        <Profile name='Goodluck' role='Student' phone='05099673182' fun='' scr='/image2751ecc0-85bf-4e.png' />
        <Profile name='Ikechukwu' role='Student' phone='05099673182' fun='' scr='/image2751ecc0-85bf-4e.png' />
        <Profile name='Brenda' role='Student' phone='05099673182' fun='Loves to swim' scr='/image2751ecc0-85bf-4e.png' />
        <Profile name='Loveth' role='Student' phone='05099673182' fun='' scr='/image2751ecc0-85bf-4e.png' />
      </div>
    </>
  );

}
