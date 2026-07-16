import React from 'react'
import { FaRobot } from "react-icons/fa6";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton
} from '@clerk/clerk-react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between h-[80px] sm:h-[90px] md:h-[100px] px-4 sm:px-8 md:px-16 lg:px-[150px] border-b border-white bg-black text-white overflow-x-hidden'>

      {/* <div className='fixed top-0 left-0 w-full z-50 flex items-center justify-between h-[80px] sm:h-[90px] md:h-[100px] px-4 sm:px-8 md:px-16 lg:px-[150px] border-b border-white bg-black text-white'></div> */}
      
      {/* Logo */}
      <div className="flex items-center gap-[10px]">
        <FaRobot className='text-[30px] sm:text-[40px] md:text-[50px]' />
        <h3 className='text-[18px] sm:text-[22px] md:text-[25px] font-[700]'>
          Khan <span className='text-blue-500'>GPT</span>
        </h3>
      </div>

      {/* Login Section (Responsive) */}
      <div className='flex items-center gap-3'>
        
        <SignedOut>
          <SignInButton>
            <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-md text-sm sm:text-base transition">
              Login
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton />
        </SignedIn>

      </div>
    </div>
  )
}

export default Navbar