import React from "react";
import { useState } from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { auth } from "@/firebaseConfig";
import {signInWithEmailAndPassword , GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc,getDoc } from "firebase/firestore";
import { db } from "@/firebaseConfig";
import { useSelector , useDispatch } from "react-redux";
import { signIn } from "@/features/auth/authSlice";
const SignInEmail = ()=>{
    
   const [statesign ,  setStatesign] = useState({
    email:'',
    password:''
   })


  const {status , error} =useSelector((s)=>s.auth)
   const Dispatch = useDispatch()
   const handleChange =(e)=>{
       const {name , value} = e.target ;
       setStatesign((prev)=>({
        ...prev,
        [name]:value
       }))
   }
    const  handleSignIn =  (e)=>{
       e.preventDefault();
//  try {
//       const { user } = await signInWithEmailAndPassword(auth, statesign.email, statesign.password);
   
//        const snap = await getDoc(doc(db, "users/", user.uid));

//     if (snap.exists()) {
//       alert("Welcome " + snap.data().name);
//     }
//     } catch (error) {
//       alert(error.code);
//     }
       Dispatch(signIn(statesign))
       setStatesign({
        email:'',
        password:''
       })
   }

   async function handleGoogle() {
  try {
    const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
    alert(`Welcome ${user.email}`);
  }catch(error) {
    alert(error.code);
  }
}
    return(
        <>
        <div className="container-sign-in">
            <h2 className="mb-3 text-2xl font-semibold">I already have account </h2>
            <h6 className="mb-10 text-lg ">Sign in with your email and password</h6>
            <div className="sign-in-container">
           
             <Input value={statesign.email} name="email" type="email" onChange={handleChange} placeholder="email" className="mb-6 bg-white" />
             <Input value={statesign.password} name="password"  onChange={handleChange} className="mb-10 bg-white" id="input-demo-api-key" type="password" placeholder="password..." />
             <div className="button-container flex flex-col sm:flex-row gap-5 items-center">
               <Button type="button" onClick={handleSignIn} className="uppercase px-8 py-6 rounded-sm">Sing in</Button>
               <Button type="button" onClick={handleGoogle} className="uppercase bg-sky-800 px-4 py-3 sm:px-8 sm:py-6 rounded-sm">Sing in with google</Button>
             </div>
           
            </div>
            {/* {error && <p className="rounded-lg shadow-lg p-3 font-serif text-red-600 border-gray-300 border-1 text-lg text-center my-6  uppercase tracking-wide"> check email or password</p>} */}
        </div>
        </>
    )
}
export default SignInEmail