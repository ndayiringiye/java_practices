import React from 'react'

const ContactUs = () => {
  return (
    <div className='w-11/12 max-w-2xl mx-auto bg-blue-100 p-6 rounded-xl shadow-md mt-10'>
      <h2 className='text-2xl text-blue-900 font-semibold mb-4'>Contact Me</h2>

      <form className='grid grid-cols-1 gap-4'>
        <input
          type="text"
          placeholder='Enter your name'
          className="p-3 border border-blue-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          name="message"
          id="sms"
          placeholder='Enter your message'
          rows="5"
          className="p-3 border border-blue-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>

        <button
          type="submit"
          className='bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition'
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default ContactUs
