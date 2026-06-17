import Navbar from "../navbar/Navbar"

interface Ilayot{
 children:React.ReactNode
}

function Layout ({children} :Ilayot){
    
    return(
        <div>
            <Navbar/>
            {children}
        </div>
    )

}
 export default Layout