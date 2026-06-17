import type {  ComponentProps } from "react";


type Tvariant ="primary" | "secondary" | "danger" |"warning" |"success"|"black"
type Tbutton = ComponentProps<"button"> & {
 variant ?: Tvariant
}
 
 const Button = ( {children , variant ,style , ...rest } :Tbutton) => {
  
    
    return (
        <button {...rest} style={{borderRadius:"6px", padding:"4px 8px", ...style , ...chekvariant(variant)}} >
            {children}
        </button>
    );
 }
 
 export default Button;

  function chekvariant ( variant ?: Tvariant){
   if (variant === "primary"){ return {backgroundColor  :"#007bff" , color:"white"};}
   else if (variant === "secondary") {return {backgroundColor :"gray" , color:"black"};}
   else if (variant === "danger") {return {backgroundColor  :"red" , color:"white"};}
   else if (variant === "warning") { return {backgroundColor :"yellow" , color :"black"};}
   else if ( variant ==="success"){ return { backgroundColor : "green" , color:"white"}}
   else if ( variant ==="black"){ return { backgroundColor : "black" , color:"white"}}

  }
 