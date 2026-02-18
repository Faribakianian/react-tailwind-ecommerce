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
              <div className="border  gap-5 p-4 h-[450px]  grid grid-cols-12" >
                 <div className=" space-y-4 bg-gray-100 p-14 text-left col-span-9 ">
                    <p  className="font-bold text-[25px]" > {product?.title}</p>
                    <p className="pt-6" >{product?.description}</p>
                    <span className="text-gray-700"> {product?.price}$</span>
                    <div className="pt-16">
                  
                    {
                    getProductQty (parseInt(params.id as string)) === 0 ? 
                   <Button variant="primary"  className="mt-4 w-[50%] text-[18px] !py-4" onClick={()=>
                    handleIncreaseProductQty(parseInt(params.id as string)) }>
                    add to cart
                    </Button>  
                    :
                    <>
                    <div className=" grid grid-cols-3 w-[25%]  ">
                     <Button variant="primary"  className="mt-4  text-[18px] " onClick={()=>
                    handleIncreaseProductQty(parseInt(params.id as string)) }>
                     +
                    </Button>  
                     <span className="flex justify-center items-center  ">{getProductQty (parseInt(params.id as string))}</span>
                     <Button variant="primary"  className="mt-4  text-[18px] " onClick= {()=>
                    handleDecraseProductQty(parseInt(params.id as string)) }>
                    -
                     </Button>
                    </div>
                    <div>
                    <Button variant="danger"  className="mt-4 w-[25%] text-[18px] " onClick={()=>
                    handleRemoveProduct(parseInt(params.id as string)) }>
                    Remove
                    </Button> 
                     </div>

                    </>
                    }
                   
                    </div>
             
                 </div>
                 <div className=" col-span-3 ">
                 <img className="rounded" src={product?.image} alt=""  />
                
                 </div>
        </div>
         </div>
        
       </Container>
    )
 }
 export default Product