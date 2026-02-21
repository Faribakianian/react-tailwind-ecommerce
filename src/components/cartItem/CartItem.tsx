import { useEffect, useState } from "react";
import Button from "../button/Button";
import type { IProduct } from "../../types/server";
import { getproduct } from "../../services/api";
import { Link } from "react-router-dom";
import { useShoppingCartContex } from "../context/shoppingCartContext";

interface ICartItem {
    id:number;
    qty:number;
}
const CartItem = ({id , qty}:ICartItem) => {
    const [product, setProduct] = useState<IProduct>();
    const {handleDecraseProductQty , handleIncreaseProductQty ,handleRemoveProduct}=useShoppingCartContex()
    useEffect(() => {
        getproduct(id).then((data)=>{
            setProduct(data)
        })
     
    }, []);
    return (
        <div className="flex w-full h-28 border-b flex-row-reverse mb-2  ">
             <Link to={`product/${id}` } ><img className="h-28 w-32 rounded" src={product?.image} alt=""  /></Link>
            <div>
                <p className="text-right   p-3"> {product?.title}</p>
                <Button onClick={()=>handleIncreaseProductQty(id)} className="!px-3" variant="primary">+</Button>
                <span className="p-2">{qty}</span>
                <Button onClick={()=>handleDecraseProductQty(id)} className="!px-3" variant="primary">-</Button>
                <Button onClick={()=>handleRemoveProduct(id)} className="mx-2" variant="danger">remove</Button>
             </div>
              
        </div>
    );
}

export default CartItem;
