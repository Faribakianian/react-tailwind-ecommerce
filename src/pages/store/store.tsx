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
            <h1 className=" w-fixed  pt-24 text-right font-bold text-lg  ">  جدیدترین محصولات </h1>
            <div  className=" grid grid-cols-2  overflow-hidden w-fixed  md:grid-cols-3 lg:grid-cols-4 gap-2 mt-4">
               {
               products.map((item) => (
               <Link to={`/product/${item.id}`}><ProudactItems {...item} /></Link>
               ))}
      
           


            </div>
        </main>
        <p className=" text-right my-5"> سولات متداول </p>
       </Container>
      <Accordeon />
     
       </>
     
    )
 }
 export default Store