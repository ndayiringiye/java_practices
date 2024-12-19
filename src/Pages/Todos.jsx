import { useEffect } from "react"
import { useState } from "react"
import ApiPost from "./ApiPost"

const Todos = () => {
   const [marks, setMarks]=useState(400)
   useEffect(() =>{
    console.log(marks)
   },[marks])

  return (
    <div >
      <div className="bg-blue-300">
      <div className="grid grid-cols-1 w-11/12 mx-auto bg-blue-300 py-2 px-4 text-center">
          <p>you got {marks} in exam</p>
         <button className="bg-black py-2 px-3 rounded-md outline-none text-white w-1/5 mx-auto my-4" onClick={() => setMarks(prev => prev - 25)}>decrement</button>
     </div>
     </div>
     <ApiPost />
     
    </div>
  )
}

export default Todos