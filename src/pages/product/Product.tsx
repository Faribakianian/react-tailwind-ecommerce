import { useParams } from "react-router-dom"
import Button from "../../components/button/Button"
import Container from "../../components/container/container"
import { useEffect, useState } from "react"
import { getproduct } from "../../services/api"
import type { IProduct } from "../../types/server"
import { useShoppingCartContex } from "../../components/context/shoppingCartContext"

 function Product(){

   const params = useParams<{ id :string }>();
   const [product, setProduct] = useState<IProduct>();
   const {handleIncreaseProductQty , handleDecraseProductQty , getProductQty ,handleRemoveProduct} = useShoppingCartContex();

   useEffect(() => {
      getproduct(params.id as string).then((data)=>{
         setProduct(data);
      });
     }, []);

    return(
    
       <Container>
         <div className="pt-24 flex overflow-hidden justify-end ">
              <div className="grid-rows-2 gap-5 p-2 h-auto justify-center  grid lg:grid-cols-4" >
                  <div className=" row-span-1 lg:order-last flex justify-end items-start lg:col-span-3 ">
                  <div className="pt-11 pr-5 text-right">
                     <p  className="font-bold text-[25px]" > {product?.title}</p>
                    <p className="pt-6" >{product?.description}</p>
                    <span className="text-gray-700"> {product?.price}$</span>
                    </div>
                      <img className="rounded w-[350px]  " src={product?.image1} alt=""  />
                 </div>
                
                 <div className="row-span-1  lg:order-first lg:col-span-1  w-full h-full  border-r border-r-purple-800   ">
                    
                    <p className="text-right pb-11 p-6 border-b">  برند : دیلی شاپ</p>
                  
                    {
                    getProductQty (parseInt(params.id as string)) === 0 ? 
                   <div className="flex justify-center">
                    <Button variant="black"  className="mt-4 left-0 w-[200px] text-[18px] !py-4" onClick={()=>
                    handleIncreaseProductQty(parseInt(params.id as string)) }>
                    افزودن به سبد خرید
                    </Button>  
                   </div>
                    :
                    <div className="w-full    " >
                    <div className=" flex  justify-center items-center w- p-6">
                     <Button variant="primary"  className="mt-4 mr-4 w-[100px] text-[18px] " onClick={()=>
                    handleIncreaseProductQty(parseInt(params.id as string)) }>
                     +
                    </Button>  
                     <span className="  ">{getProductQty (parseInt(params.id as string))}</span>
                     <Button variant="primary"  className="mt-4 ml-4 w-[100px] text-[18px] " onClick= {()=>
                    handleDecraseProductQty(parseInt(params.id as string)) }>
                    -
                     </Button>
                    </div>
                    <div className="  flex justify-center  p-6">
                    <Button variant="danger"  className="w-[200px]" onClick={()=>
                    handleRemoveProduct(parseInt(params.id as string)) }>
                    حذف از سبد خرید
                    </Button> 
                     </div>

                    </div>
                    }
                   
                    
             
                 </div>
                
                 
        </div>
         </div>
        
       </Container>
    )
 }
 export default Product