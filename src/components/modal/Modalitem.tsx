
import React, { useState } from 'react';
interface Istyled{
    styled:React.CSSProperties
}
interface Ilogin{
    username:string 
    password:number
}
interface Ilist{
    id:number 
    numb:string 
    alt:string
}

const list :Ilist[]=[
{
    id:2 ,
    numb:"486e",
    alt:"ryyyyyyyyyyyyyyyyg"
},
{
    id:3 ,
    numb:"677777",
    alt:"ryyyyyg"
},
{
    id:4 ,
    numb:"7599999",
    alt:"ryy554885yg"
},
]
  
const Modalitem = ({styled}:Istyled) => {
 const [login , setLogin] = useState<Ilogin | null >(null)
 const [img , setImg]=useState<{id:number , numb:string ,alt:string}|null  >(null)


 const inhandler=()=>{
    
 }
 const outhandler=()=>{
    setLogin(null)
 }
 const handelclick=({id , numb ,alt}:Ilist)=>{
 
 setImg({id , numb ,alt})
    
 }
    return (
        <div>
            <div style={styled}>
            <button onClick={inhandler}>login</button>
            <button onClick={outhandler}>logout</button>
            <p>you {login ?"login":"not login"}</p>
            
            
           </div>
           <div>
            {
               list.map((item)=>(<img key={item.id}  src={item.numb} alt={item.alt}  />))
            }
            <span>
               
            </span>
           </div>
      
        </div>
    );
}

export default Modalitem;
