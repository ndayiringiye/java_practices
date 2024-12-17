import city from "../images/city.png";
import lovely from "../images/lovely.png"
import fit from "../images/fit.png"
import images from "../Image.json";


const Learning = () => {

  return (
    <div className="grid grid-cols-3 gap-4 px-3 py-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 sm:w-full ">
      <img className="h-screen" src={city} alt="city" />
      <img className="h-screen" src={lovely} alt="lovely" />
      <img className="h-screen" src={fit} alt="fit" />
      
        {images.map((image, index ) =>(
          <div>
            <h1 className="text-blue-400 text-xl font-bold">{image.title}</h1>
         <img key={index} src={image.src} alt={image.alt} onClick={() => alert((image.alert))} className="h-full "/>
         
         </div>
        ))}
     
   
      </div>




  )
}

export default Learning