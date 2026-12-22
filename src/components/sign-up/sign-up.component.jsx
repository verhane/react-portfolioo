import React from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import { auth } from "@/firebaseConfig";
import { getDatabase, ref, set } from "firebase/database";
import { db } from "@/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { signUp } from "@/features/auth/authSlice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
const SignUp = ()=>{
const [stateSignUp , setStateSignUp] = useState({
    name:'' ,
    email:'' ,
    password:'',
    confirmpassword:''
})

const {status , error} = useSelector((s)=>s.auth)
const Dispatch = useDispatch()
// async function signUp(name, email, password) {
//   try {
//     const { user } = await createUserWithEmailAndPassword(auth, email, password);

//     await setDoc(doc(db, "users/" + user.uid), {
//       name: name,
//       email: email,
//       createdAt: serverTimestamp()
//     }); 
//      console.log(user)
//     alert("Account created!");
//   } catch (error) {
//     alert(error.message);
//   }
// }


const handleChngeSignUp = (e)=>{
      const   {name , value} = e.target
      setStateSignUp((prev)=>({
        ...prev,
        [name]:value
      }))
    console.log(stateSignUp) 
}
  const handelClickSignUp = (e)=>{
    e.preventDefault();

//  signUp(stateSignUp.name , stateSignUp.email , stateSignUp.password )
   Dispatch(signUp(stateSignUp))


  console.log(db)
    setStateSignUp({
        name:'',
        email:'',
        password:'',
        confirmpassword:''
    })
  }

    return  (
         
         <div className="container-sign-in max-w-150">
            <h2 className="mb-3 text-2xl font-semibold">I don't have an account </h2>
            <h6 className="mb-10 text-lg ">Sign up with your email and password</h6>
            <div className="sign-in-container">
             <Input name="name" value={stateSignUp.name} onChange={handleChngeSignUp} placeholder="Display name" className="mb-6 bg-white" />
             <Input name="email" value={stateSignUp.email} onChange={handleChngeSignUp} placeholder="Email" className="mb-6 bg-white" />
             <Input name="password" value={stateSignUp.password} onChange={handleChngeSignUp} className="mb-10 bg-white" id="input-demo-api-key" type="password" placeholder="password..." />
             <Input name="confirmpassword" value={stateSignUp.confirmpassword} onChange={handleChngeSignUp} className="mb-10 bg-white" id="input-demo-api-key" type="password" placeholder="confirm password..." />

             <div className="button-container mb-5">
               <Button disabled={status === "loading"}  onClick={handelClickSignUp} className="uppercase  px-10 py-6 rounded-sm">Sing up</Button>
             </div>

            </div>
            {error && <p className="rounded-lg shadow-lg p-3 font-serif text-red-600 border-gray-300 border-1 text-xl font-semibol uppercase tracking-wide">{error}</p>}
        </div>
       
    )
}
export default SignUp;