import React from 'react'
import { assets } from '../assets/assets'

const NavBar = () => {
  return (
    <div className='flex items-center justify-between absolute top-0 h-[65px] w-full shadow-lg'>
        <div className='flex h-11/12 w-auto ml-10 items-center '>
        <img className='h-full w-min' src={assets.logo}/>
        <h1 className='text-black top-5 ml-1 font-extrabold text-2xl'>Listify</h1>
        </div>
        <div className='flex gap-4 mr-14 text-md '>
        <h3>About Us</h3>
        <h3>Contacts</h3> 
        </div>
     
        
    
    </div>
  )
}

export default NavBar
