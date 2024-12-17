import React from 'react'
import { Outlet } from 'react-router'

const TestLayOut = () => {
  return (
    <div>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet explicabo expedita itaque, cumque, magnam libero, accusantium repudiandae nemo repellendus omnis illum nesciunt excepturi sequi quam cum officiis temporibus doloribus aut.</p>
        <Outlet />
    </div>
  )
}

export default TestLayOut