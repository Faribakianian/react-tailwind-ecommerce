
import React, { useState } from 'react';
import Carticon from '../../assets/icon/Carticon';
import Modalitem from './Modalitem';

const Modal = () => {
    const [showmodal , setShowmodal]=useState(false);
     const modalHandler=()=>{
      setShowmodal(!showmodal)
     }
    return (
        <div  >
        <div className='' onClick={modalHandler}><Carticon className="h-11 w-11"  /></div>
        <div className = {` bg-white box-border z-50 fixed border shadow-md p-5 transition-all duration-500 top-[20%] left-[10%] ${showmodal?"w-[300px] h-[300px]":"w-0"} `} >
            
            <Modalitem styled={{border:"1px  solid"}} />
        </div>
        </div>
    );
}

export default Modal;

