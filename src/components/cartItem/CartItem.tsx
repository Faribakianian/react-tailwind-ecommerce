import Button from "../button/Button";


const CartItem = () => {
    return (
        <div className="flex w-full h-28 border-b flex-row-reverse mb-2  ">
             <img className="h-28 rounded" src="https://cdn.asriran.com/files/fa/news/1399/8/21/1154472_157.jpg" alt=""  />
            <div>
                <p className="text-right  p-3"> نام محصول </p>
                <Button className="!px-3" variant="primary">+</Button>
                <span className="p-2">1</span>
                <Button className="!px-3" variant="primary">-</Button>
                <Button className="mx-2" variant="danger">remove</Button>
             </div>
              
        </div>
    );
}

export default CartItem;
