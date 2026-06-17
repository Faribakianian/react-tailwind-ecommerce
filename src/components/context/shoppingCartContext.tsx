import { createContext, useContext, useEffect, useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import { login } from "../../services/api";
import { useNavigate } from "react-router-dom";

interface ShoppingCartProvaider {
    children:React.ReactNode
}
interface CartItem{
    id:number;
    qty:number;
}
interface ShoppingCartContex{
    cartItems :CartItem[]
    handleIncreaseProductQty:(id : number) => void
    handleDecraseProductQty:(id : number) => void
    getProductQty :(id : number) => number
    handleRemoveProduct:(id : number) => void
    cartQty:number
    islogin:boolean
    handleLogin :()=>  void 

}

export const ShoppingCartContex = createContext<ShoppingCartContex>({} as ShoppingCartContex);

export const useShoppingCartContex=()=>{
    return useContext(ShoppingCartContex)
}

export function ShoppingCartProvaider ({children}:ShoppingCartProvaider){
    

    const [cartItems, setCartItems] = useLocalStorage<CartItem[]>("cartItems",[]);

    const handleIncreaseProductQty =(id: number)=>{
        setCartItems( currentItems =>{
            let selectedItem=currentItems.find(item=> item.id == id);
            if(selectedItem == null){
                return[...currentItems , {id:id ,qty:1}];
            }
            else{
               return currentItems.map(item =>{
                    if(item.id == id){         
                    return {...item , qty: item.qty + 1}
                    }
                    else{
                        return item
                    }
                })
            }
        })
    }
    const handleDecraseProductQty = (id :number)=>{
     setCartItems(currentItems => {
     let selectedItem =currentItems.find((item) => item.id ==id);

     if(selectedItem?.qty ===1){
        return currentItems.filter(item => item.id !== id)
     }
     else {
        return currentItems.map((item)=>{
            if (item.id == id){
                return{...item ,qty:item.qty - 1};
            }else { return item}
        })
     }
     })

    }
    const getProductQty =(id : number) =>{
     return cartItems.find(item => item.id == id)?.qty  || 0
    }
    const handleRemoveProduct =(id : number)=>{
        setCartItems(currentItems => currentItems.filter(item => item.id != id))
       
    }
    const cartQty =cartItems.reduce((totalQty, item)=>totalQty + item.qty ,0);

     const [islogin, setIslogin] = useState(false);
     const navigate =useNavigate()
     const handleLogin =()=>{

        login("fariba" ,"1234").finally(()=>{
            let token =  "N2IxYjUzMzQtMDkwYi00ODE0LWIzZWQtOWI4YWRkMDlkOGI4OjY0YWNmYTc4LWJmMzEtNDQ1Zi04NDI3LTgzOGJiYjEyMWRkMg"
            localStorage.setItem("token",token);
            setIslogin(true);
            navigate ("/")
        })
        
     };
     useEffect(() => {
      let token =localStorage.getItem("token")
      if(token){
       setIslogin(true);
      }
     }, []);

    return(
        <ShoppingCartContex.Provider value={{cartItems , handleIncreaseProductQty ,handleDecraseProductQty , getProductQty ,handleRemoveProduct ,cartQty  ,islogin ,handleLogin}}>
          {children}
        </ShoppingCartContex.Provider>
    )
}