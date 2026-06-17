import { useEffect, useMemo, useState } from "react"
import Footer from "../../components/footer/Footer"
import ProudactItems from "../../components/productItem/ProductItem"
import type { IProduct } from "../../types/server"
import { getproducts } from "../../services/api";
import Container from "../../components/container/container";
import Slibar from "../../components/slidimage/Slibar";

 
  function Home (){
    const [products ,setProducts] = useState<IProduct[]>([]);
    const [isloading , setIsloading] =useState(true);
    useEffect(()=>{
    getproducts().then((result)=>{setProducts(result); setIsloading(false)})
    
    },[]);
    const category =useMemo(()=>{
      console.log("در حال محاسبه")
    return{
    shomiz : products.filter(item => item.category ==="shomiz"),
    colection :products.filter(item=>item.category === "bahare"),
    set :products.filter(item=>item.category==="set"),
    jackets:products.filter(item=>item.category==="jackets")
    }
  
    },[products ])
    if (isloading) return <p> در حال بارگذاری</p>
      
    
    return(
      <Container>
       <div className="pt-24">
         <div className="mb-9 ">
          <Slibar/>
         </div> 
       <div className="flex items-center mx-auto text-center  pb-9 " >
        <hr className="flex-1 border-t border-gray-200 " />
          <span className=" mx-3 w-auto  font-bold text-2xl ">تخفیفات ویژه</span>
        <hr className="flex-1 border-t border-gray-200 " />
      </div>
      <div className="gap-5 flex h-[450] overflow-y-hidden ">
    
        {
          category.shomiz.length >0 
          ? category.shomiz.map(item=><ProudactItems  key={item.id} {...item} />)
          :  <p> موجود نیست</p> 
        }
       
       
      </div>
       <div className="flex items-center mx-auto text-center  pb-9 " >
        <hr className="flex-1 border-t border-gray-200 " />
        <span className=" mx-3 w-auto font-bold text-2xl ">کالکشن بهاره</span>
        <hr className="flex-1 border-t border-gray-200 " />
      </div>
       <div className="gap-5 flex h-[450] overflow-y-hidden overflow-x-scroll mb-16  ">
        {
          category.jackets.length>0
          ? category.jackets.map(item=><ProudactItems  key={item.id} {...item} />)
          :  <p> موجود نیست</p> 
        }
       
      </div>
       <div className="flex items-center mx-auto text-center  pb-9 " >
        <hr className="flex-1 border-t border-gray-200 " />
        <span className=" mx-3 w-auto font-bold text-2xl ">کت</span>
        <hr className="flex-1 border-t border-gray-200 " />
      </div>
       <div className="gap-5 flex h-[450] overflow-y-hidden overflow-x-scroll mb-16  ">
        {
          category.set.length>0
          ? category.set.map(item=><ProudactItems  key={item.id} {...item} />)
          :  <p> موجود نیست</p> 
        }
       
      </div>
       <div className="flex items-center mx-auto text-center  pb-9 " >
        <hr className="flex-1 border-t border-gray-200 " />
        <span className="mx-3 w-auto  font-bold text-2xl ">شومیز</span>
        <hr className="flex-1 border-t border-gray-200 " />
      </div>
       <div className="gap-5 flex h-[450] overflow-y-hidden overflow-x-scroll mb-16  ">
        {
          category.colection.length>0
          ? category.colection.map(item=><ProudactItems  key={item.id} {...item} />)
          :  <p> موجود نیست</p> 
        }
       
      </div>
       <div className="flex items-center mx-auto text-center  pb-9 " >
        <hr className="flex-1 border-t border-gray-200 " />
        <span className=" mx-3 w-auto  font-bold text-2xl "> ست</span>
        <hr className="flex-1 border-t border-gray-200 " />
      </div>
       <div className="w-full h-[430px] border grid-cols-4 overflow-x-scroll mb-16  ">

       
      </div>
        <Footer/>

      </div>
    
  
      </Container>
    )
  }
  export default Home