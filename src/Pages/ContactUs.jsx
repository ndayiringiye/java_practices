import React from 'react'

const ContactUs = () => {
  return (
    <div className='w-11/12 mx-auto bg-blue-400'>
        <h2 className='text-red-400'>Contact me </h2>
        <form action="" className=' grid grid-cols-1'>
            <input type="text" placeholder='Enter your name' className="border borde-red-400"/>
            <textarea name="message" id="sms" placeholder='Enter you message'></textarea>
            <button className='border-2 border-blue-400 ruonded-md text-white outline-none hover:green-900 bg-blue-400'>Submit</button>
        </form>
    </div>
  )
}

export default ContactUs