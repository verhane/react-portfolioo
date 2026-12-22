import React from "react";
import SignUp from "@/components/sign-up/sign-up.component";
import SignInEmail from "@/components/sign-in/sign-in.component";
const SignIn = ()=>{
    return(
        <>
        <div className="sing-in-sign-out flex flex-row gap-20  justify-between flex-wrap">
            
           <SignInEmail/>
          
           <SignUp/>
          
        </div>
       
        </>
    )
}
export  default SignIn