import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const LayOut = () => {
  return (
    <>
      <nav className="bg-blue-800 text-white px-6 py-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Status</h1>
          <ul className="flex space-x-6 text-lg">
            <li>
              <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
            </li>
            <li>
              <Link to="/contact-us" className="hover:text-yellow-300 transition">Contact</Link>
            </li>
            <li>
              <Link to="/project" className="hover:text-yellow-300 transition">Projects</Link>
            </li>
            <li>
              <Link to="/learning" className="hover:text-yellow-300 transition">Learning</Link>
            </li>
            <li>
              <Link to="/todos" className="hover:text-yellow-300 transition">Todos</Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className=" bg-gray-100">
        <Outlet />
      </main>
    </>
  )
}

export default LayOut
