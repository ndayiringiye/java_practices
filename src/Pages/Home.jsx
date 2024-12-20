import SelectCountry from "./SelectCountry"

const Home = () => {
  return (
 <div className="bg-green-900">
 <div className="flex justify-center flex-col w-11/12 mx-auto bg-green-900 py-2 px-4 ">
    <h2 className="text-center text-white capitalize font-bold text-2xl">I'am<span className="text-blue-400 ">david</span> </h2>
    <h3 className="text-blue-400 font-semibold text-center">I'am developer</h3>
    <p className="text-white " >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi nobis accusantium obcaecati, nisi veniam quaerat laudantium, vitae exercitationem eum cumque illum laborum odit molestias sit tempore officiis eos recusandae quis ratione quidem vel. Distinctio sequi veniam, rerum tempore iure fugit facere nulla blanditiis id dicta commodi quibusdam iusto saepe totam.</p>
 </div>
 <SelectCountry />
 </div> 
  )
}

export default Home