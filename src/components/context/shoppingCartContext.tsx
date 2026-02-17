import { createContext, useContext, useState } from "react";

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
}

export const ShoppingCartContex = createContext<ShoppingCartContex>({} as ShoppingCartContex);

export const useShoppingCartContex=()=>{
    return useContext(ShoppingCartContex)
}

export function ShoppingCartProvaider ({children}:ShoppingCartProvaider){
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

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

    return(
        <ShoppingCartContex.Provider value={{cartItems , handleIncreaseProductQty ,handleDecraseProductQty , getProductQty }}>
          {children}
        </ShoppingCartContex.Provider>
    )
}