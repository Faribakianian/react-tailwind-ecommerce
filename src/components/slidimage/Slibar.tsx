import { useEffect, useState } from "react"

export default function Slibar() {
 const [currentimg , setCurrentimg]=useState(0)

    const image =[
        "https://volgagallery.com/image_surb/slide_3_site.jpg?v=gYLgDeajAn-CzDmDfqVohf8Sn2J-_l8F3rKtVGfVuKE",
        "https://almasgallerry.com/uploads/sliders/7b1d5a32c6ef40f5619eed06cbcf7019.jpg"
    ]
    useEffect(()=>{
    const imgtime= setInterval(()=>{
        setCurrentimg(pravIndex=>( pravIndex + 1)% image.length);
    },5000);
    return()=> clearInterval(imgtime)
    },[image.length])
    return(
   <div className=" ">
   <img className="transition-all ease-in-out rounded-md duration-1000 border w-full h-[300px] lg:h-[90vh] " src={image[currentimg]} />
   </div>
    )
};
