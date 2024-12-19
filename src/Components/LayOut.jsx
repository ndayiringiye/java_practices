import React from 'react'
import { Link, Links, Outlet } from 'react-router'

const LayOut = () => {
  return (
    <>
    <nav className='bg-blue-600 flex justify-between items-center px-6 text-white'>
        <h2>
            <Link to="/">coding school</Link>
             </h2>
        <div  className='bg-blue-600 flex justify-between gap-10 py-2 px-3'>
            <Link  to="/">Home</Link>
            <Link  to="/contact-us">Contact</Link>
            <Link  to="/project">Projects</Link>
            <Link  to="/learning">randing</Link>
            <Link  to="/todos">todos</Link>

        </div>
    </nav>
    <div>
        <Outlet/>
    </div>
    </>
  )
}

export default LayOut