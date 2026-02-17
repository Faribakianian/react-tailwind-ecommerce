import type { IProduct } from "../../types/server"

type productitem = IProduct

function ProudactItems({title , price , description , image}:productitem){
    return(
        <div className=" border   rounded p-4 ">
                  <div className=" flex justify-center  items-center  rounded">
                  <img className=" rounded  h-[270px]" src={image} alt=""  />
                  </div>
                  <div className=" flex justify-between text-base mt-3">
                   
                    <p className="line-clamp-1 font-bold w-36">{title}</p>
                      <p>{price}$</p>
                   
                  </div>
                  <p className="line-clamp-2 text-left text-gray-500"> {description}</p>
        </div>
    )
}

export default ProudactItems