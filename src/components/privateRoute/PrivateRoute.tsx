import {Navigate, Outlet} from  "react-router-dom"
import { useShoppingCartContex } from "../context/shoppingCartContext"

 function PrivateRoute (){

    const {islogin} =useShoppingCartContex()

    return(
        <>
         {
            islogin ? <Outlet /> :<Navigate to="/login"  />
          }
      
        
        </>
    )
}

export default PrivateRoute

