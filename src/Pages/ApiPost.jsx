import { useEffect, useState } from "react"
import { data } from "react-router"
import { GridLoader } from "react-spinners"

const ApiPost = () => {
  const URL = "https://jsonplaceholder.typicode.com/posts"
  const [posts, setPosts] = useState(null)
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    FetchPost()
  }, [])
  const FetchPost = async () => {
    setLoading(true)
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data)
    setPosts(data);
    setLoading(false)
  }

  return (
    <div >

{loading && (
        <div className="flex items-center justify-center h-screen">
          <GridLoader
            color="#5af1fa"
            size={40}
          />
        </div>
      )}


      <div className="bg-black">
        <div className="grid grid-cols-3 w-11/12 mx-auto gap-4 text-white text-xl  bg-black lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
          {posts && posts.map((post, index) => (
            <div className="border-2 border-green-200 rounded-md py-2 px-3 my-4">
              <h2 className="text-blue-400" key={index} >{post.title}</h2>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ApiPost