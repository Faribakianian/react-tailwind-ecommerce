import Button from "../../components/button/Button";
import Container from "../../components/container/container";
import { useShoppingCartContex } from "../../components/context/shoppingCartContext";



export default function Login() {
    const {handleLogin}=useShoppingCartContex()
    return(
   
    <Container>
        <main className="flex items-center justify-center pt-28 ">
            <div className="border-b-2 shadow bg-[#f5f5f5] w-[400px] h-[400px] rounded-3xl">
                <div className="h-[20%] border-b-2 font-bold text-[27px]  flex justify-center items-center ">Login</div>
                <div className="h-[80%]  p-8">
                    
                    <input className="border h-14 mt-5 !px-2  w-full rounded-3xl" type="text"  placeholder="username"/>
                    <input className="border h-14 mt-5 !px-2 w-full rounded-3xl" type="text"  placeholder="password"/>
                    <Button onClick={handleLogin} className="w-[50%] mt-5 ml-[80px] !p-3 !rounded-3xl" variant="primary">Login</Button>
                </div>

            </div>
        </main>
    </Container>
   
   
    )
};
