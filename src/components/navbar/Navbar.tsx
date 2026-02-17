import { Link, Links } from "react-router-dom"
import { useState } from "react"
import Container from "../container/container"
import img from "../../assets/image/dalishop.png"
import Carticon from "../../assets/icon/Carticon"
import Searchicon from "../../assets/icon/searchicon"
import Homeicon from "../../assets/icon/Homeicon"
import Storeicone from "../../assets/icon/Storeicone"
import Hamburger from "../../assets/icon/Hamburger"
import CrossIcon from "../../assets/icon/CrossIcon"


interface Idata{
  title:string 
  url:string
}
function Navbar (){

  const data :Idata =[
    {
      title:" خانه",
      url:"/"
    },
    {
      title:"فروشگاه",
      url:"/"
    }
  ]
  
  const [menoIsOpen , setMenoIsOpen] =useState(false)

 const handler = (e:React.MouseEvent<HTMLDivElement>) =>
 { const target =e.target as HTMLElement;
   if  (target.id === "wrapper ")  { setMenoIsOpen(false); } else {setMenoIsOpen(true)}
  
 }
    return(
      <>
        <div className=" flex items-center justify-center fixed overflow-hidden shadow border-b bg-slate-50 mt-0  h-20 w-full  ">
           <Container>
             < div className=" items-center flex flex-row-reverse justify-between">
               
               <div className="  flex items-center justify-center flex-row-reverse">
                 <div className="block md:hidden items-center z-50 ">
                  {
                  menoIsOpen == true 
                  ? <button onClick={ ()=>setMenoIsOpen(!menoIsOpen)}className=""><CrossIcon className="h-12 w-12" /> </button>
                  : <button onClick={()=>setMenoIsOpen(!menoIsOpen)} className=""><Hamburger className="h-12 w-12"/></button>
                  }
                </div>
                 <img className="h-28" src={img} alt="icon"  />
                 <ul className="hidden md:flex items-center   ">
                  <li className="ml-2 font-bold text-[20px]"> <Link to="/store"> Store </Link></li>
                  <li className="ml-2 font-bold text-[20px]"> <Link to="/" > Home </Link></li>
                </ul>
              
               </div>
                

             <div className=" flex pr-0 items-center ">
                 <div> <Link to="/cart"><Carticon className="h-12 w-12" /></Link></div>
                 <div className="hidden md:flex h-10 bg-neutral-100 ml-2  flex-row-reverse items-center justify-start border rounded-lg mr-7">
                 <input className="bg-neutral-100" type="text" placeholder="serch ..." /> 
                 <div><Searchicon className="h-10 w-8 bg-neutral-100"/></div>

                </div>
            </div>
             </div>
           </Container>
        </div>
        <div className={`z-40 w-[15rem] h-screen mt-20 fixed  transition-all duration-500 bg-blue-200 border ${menoIsOpen?"right-0" :"right-[-15rem]"}`}>

        </div>
       {
        menoIsOpen
        ?<div className="z-30 cursor-pointer fixed top-0 bottom-0 h-screen left-0 right-0 transition-all duration-500 " id="wrapper "onClick={handler}></div>
        :<></>
       }
        </>
    ) 
}

export default Navbar