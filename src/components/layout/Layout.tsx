import Navbar from "../navbar/Navbar"

interface Ilayot{
 children:React.ReactNode
}

function Layout ({children} :Ilayot){
    return(
        <>
            <Navbar/>
           {children}  
        </>
    )
}
 export default Layout