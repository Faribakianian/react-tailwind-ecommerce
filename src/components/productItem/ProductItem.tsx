import { useState } from "react"
import type { IProduct } from "../../types/server"

type productitem = IProduct

function ProudactItems({title , price , description , image1 ,imagehover}:productitem){

    const [imghover ,setImghover ]=useState(false)
    const [currentImage , setCurrentImage]=useState<string>(image1)

    const handleimageEnter=()=>{
        if (imagehover){
            setCurrentImage(imagehover)
        }
        setImghover(true)

    }
    const handleimageLeave=()=>{
        setCurrentImage(image1)
        setImghover(false)
    }
    return(
        <div className=" box-border bg-[Rgba(249,169,105,0.3)]  mb-9  rounded   w-[300px]  snap-start shrink-0 hover:shadow-xl " >
                  <div className="justify-center overflow-hidden relative h-[370px] items-center  rounded " onMouseEnter={handleimageEnter} onMouseLeave={handleimageLeave}>
                  <img className="rounded  absolute transition-all ease-in-out  duration-1000 w-[100%] " src={currentImage} alt=""  />
                  <div className={`h-[40px]  opacity-35 bg-black text-white text-center flex transition-all justify-center items-center duration-500 absolute w-full ${imghover ?"bottom-0":"bottom-[-40px]"} `  }>انتخاب گزینه ها</div>
                  </div>
                  <div className="text-center py-2 text-[14px] mt-3">
                    <p className=" font-bold  ">{title}</p>
                      <p>{price}$</p>
                   
                  </div>
                  
        </div>
    )
}

export default ProudactItems