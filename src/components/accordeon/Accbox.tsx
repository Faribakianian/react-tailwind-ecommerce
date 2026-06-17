

 import { useState } from 'react';

export interface idata {
    title:string,
    desc:string
    id?:number
   
}
 
 
 const Accbox = ({title,desc,id}:idata) => {
    const [ accordeonopen , setAccordeonopen ]= useState(false)
    return ( 
        <div>
            <div className='bg-zinc-200 p-3 rounded-xl flex flex-col transition-all  duration-500'>
                <button onClick={()=>setAccordeonopen( !accordeonopen)} className={` cursor-pointer ${accordeonopen ? "text-indigo-500":"text-zinc-900"}`}>
                    <h3 className=' text-right  text-base font-bold'>{title}</h3>
                </button>
                <div className={`grid overflow-hidden transition-all duration-500 ${accordeonopen ? "grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}`}>
                    <div className='px-4 overflow-hidden text-sm text-slate-600 text-right len '>
                        {desc}
                    </div>
                </div>

            </div>
        </div>
    );
 }
 
 export default Accbox;
 