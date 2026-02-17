import { Route, Routes } from "react-router-dom"

import Store from "./pages/store/store"
import Home from "./pages/home/Home"
import Layout from "./components/layout/Layout"
import Product from "./pages/product/Product"
import Cart from "./pages/cart/Cart"
import { ShoppingCartProvaider } from "./components/context/shoppingCartContext"



function App() {
 
  return (
   <ShoppingCartProvaider>
     <Layout  >
      <Routes>
      <Route path="/" element={<Home />}/>
      <Route  path="/store" element={<Store />}/> 
      <Route path="/product/:id" element={<Product />}/>
      <Route path="/cart" element={<Cart />}/>
      </Routes>
     </Layout> 
   </ShoppingCartProvaider>
   
  )
}

export default App
