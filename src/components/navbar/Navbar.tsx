import { Link } from "react-router-dom"
import { useState } from "react"
import Container from "../container/container"
import img from "../../assets/image/dalishop.png"
import Carticon from "../../assets/icon/Carticon"
import Searchicon from "../../assets/icon/searchicon"
import CrossIcon from "../../assets/icon/CrossIcon"
import { useShoppingCartContex } from "../context/shoppingCartContext"
import Hamburger from "../../assets/icon/Hamburger"
import Modal from "../modal/Modal"



function Navbar (){

 
  
  const [menoIsOpen , setMenoIsOpen] =useState(false)
  const {cartQty}=useShoppingCartContex()

 const handler = (e:React.MouseEvent<HTMLDivElement>) =>
 { const target =e.target as HTMLElement;
   if  (target.id === "wrapper ")  { setMenoIsOpen(false); } else {setMenoIsOpen(true)}
  
 }
    return(
      <>
     
        <div className=" z-10 flex items-center justify-center fixed overflow-hidden shadow-[black] border-b bg-[#f8f8f8] mt-0 box-border h-[70px] w-full  ">
           <Container>
             < div className=" items-center flex flex-row-reverse justify-between">
                 <div className="  flex items-center justify-between flex-row-reverse">
                 <div className="block md:hidden items-center z-50 ">
                  {
                  menoIsOpen == true 
                  ? <button onClick={()=>setMenoIsOpen(!menoIsOpen)}className=""> <CrossIcon className="h-12 w-12" /> </button>
                  : <button onClick={()=>setMenoIsOpen(!menoIsOpen)} className=""><Hamburger className="h-12 w-12"/></button>
                  }
                </div>
                
                 <ul className="hidden md:flex items-center   ">
                  <li className="ml-2 font-bold text-[20px] hover:text-purple-400"> <Link to="/store"> محصولات </Link></li>
                  <li className="ml-2 font-bold text-[20px] hover:text-purple-400"> <Link to="/" > صفحه اصلی </Link></li>
                </ul>
              
               </div>
                
                <div> <img className="h-10" src={img} alt="icon"  /></div>
             

             <div className=" flex pr-0 items-center ">
                 <div className=" ">
                   <Link className="flex  relative h-14 w-14" to="/cart">
                   <Carticon className="h-11 w-11" />
                   <span className="absolute rounded-full w-5 h-5 text-center bg-red-600 text-white text-[13px] top-0 right-0">{cartQty !== 0 ? cartQty : ""}</span>
                   </Link>
                 
                 </div>
                 <div className="hidden md:flex h-10 bg-neutral-100 ml-2  flex-row-reverse items-center justify-start border rounded-lg mr-7">
                 <input className="bg-neutral-100" type="text" placeholder="serch ..." /> 
                 <div><Searchicon className="h-10 w-8 bg-[#f8f8f8]"/></div>

                </div>
            </div>
             </div>
           </Container>
        </div>
        <div className={`z-40 w-[15rem] h-screen mt-[70px] fixed  transition-all text-white opacity-70 rounded-lg duration-500 bg-black  ${menoIsOpen?"right-0" :"right-[-15rem]"}`}>
                <ul className=" text-right  ">
                  <li className="ml-2 py-5 text-[20px] hover:text-purple-400"> <Link to="/store"> محصولات </Link></li>
                  <li className="ml-2  text-[20px] hover:text-purple-400"> <Link to="/" > صفحه اصلی </Link></li>
                </ul>
        </div>
       {
        menoIsOpen
        ?<div className="z-30 cursor-pointer fixed top-0 bottom-0 h-screen bg-black opacity-20 left-0 right-0 transition-all duration-500 " id="wrapper "onClick={handler}></div>
        :<></>
       }
        </>
    ) 
}

export default Navbar