import { Link } from "react-router-dom"
import Accordeon from "../../components/accordeon/Accordeon"
import Container from "../../components/container/container"
import ProudactItems from "../../components/productItem/ProductItem"
import { useEffect, useState } from "react"
import { getproducts } from "../../services/api"
import type { IProduct } from "../../types/server"



 function Store (){
   const [products , setProducts]=useState<IProduct[]>([])
   useEffect (()=>{
      getproducts().then((result)=>{
         setProducts(result);
      })
      
   },[]);
   console.log(products);
   
    return(
      <>
       <Container>
         
          <main className="">

              <div className="flex pt-28 text-right justify-start items-center " dir="rtl" >
               <p className="text-green-400">مرتب سازی براساس : </p>
               <button>ارزان ترین-</button>
               <button> گران ترین -</button>
               <button>جدید ترین</button>
              </div>
             <div className="flex items-center mx-auto text-center  pb-9 " >
                <hr className="flex-1 border-t border-gray-200 " />
                 <span className=" mx-3 w-auto  font-bold text-2xl ">  محصولات</span>
                 <hr className="flex-1 border-t border-gray-200 " />
              </div>
            <div  className=" grid grid-cols-2  overflow-hidden w-fixed  md:grid-cols-3 lg:grid-cols-4 pb-9 gap-8 mt-4">
               {
               products.map((item) => (
               <Link to={`/product/${item.id}`}><ProudactItems {...item} /></Link>
               ))}
      
           


            </div>
        </main>
        <div className="flex items-center mx-auto text-center   py-9 " >
                <hr className="flex-1 border-t border-gray-200 " />
                 <span className=" mx-3 w-auto  font-bold text-2xl "> سوالات متداول</span>
                 <hr className="flex-1 border-t border-gray-200 " />
              </div>
        
       </Container>
      <Accordeon />
     
       </>
     
    )
 }
 export default Store