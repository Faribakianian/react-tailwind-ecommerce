import Button from "../../components/button/Button";
import CartItem from "../../components/cartItem/CartItem";
import Container from "../../components/container/container";
import {  useShoppingCartContex } from "../../components/context/shoppingCartContext";


const Cart = () => {

   const {cartItems}=useShoppingCartContex()
   
    return (
       <Container>
        <div className="mx-auto overflow-hidden grid grid-cols-7  pt-24 gap-4 ">
           
              <div className="col-span-2   p-3">
                <div className=" border-b space-y-3 pb-4">
                  <div className="flex justify-between flex-row-reverse"><p className="text-right " dir="rtl" > مبلغ کل :</p> <span>120000</span></div>
                  <div className="flex justify-between flex-row-reverse"> <p className="text-right " dir="rtl"> تخفیف :  </p> <span>20000</span></div>
                  <div className="flex justify-between flex-row-reverse"> <p className="text-right " dir="rtl"> قابل  پرداخت : </p> <span>10000</span></div>
                </div>
                  <Button className="w-full mt-9 !py-2" variant="success"> ثبت سفارش</Button>
              </div>
              <div className="col-span-5 ">
                  {cartItems.map((item=>(
                     <CartItem {...item}/>
                  )))}
                 
              </div>
        </div>
       </Container>
    );
}

export default Cart;
