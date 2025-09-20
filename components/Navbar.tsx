import React from 'react'
import type {NavLink} from "../types/globalTypes.jsx"

const Navbar = () => {
    const navLink: NavLink[] = [
        {name: "Dashboard", href:"/dashboard"},
        {name: "Analytics", href:"/dashboard"},
        {name: "Device", href:"/dashboard"},
        {name: "Setting", href:"/dashboard"},
    ]
  return (
    <div className='w-screen h-[80px] px-4 fixed top-0 left-0 right-0 text-white flex flex-row justify-evenly items-center'>
        <h1 className='font-bold text-2xl max-sm:text-md'>Vitali Fit</h1>
        <div className='flex flex-row gap-12 items-center max-sm:gap-2'>
        <div>
            <ul className='flex flex-row gap-12 max-sm:gap-2'>
                {navLink.map(item => {
                    return (
                        <li key={item.name}><a href={item.href}>{item.name}</a></li>        
                    )
                })}
            </ul>
        </div>
        <div>
            <a href="/login" className='block'>
            <button className='outline-1 outline-white px-4 py-1 rounded-md cursor-pointer'>Login</button>
            </a>
        </div>
        </div>
    </div>
  )
}

export default Navbar
