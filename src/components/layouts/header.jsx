import React from "react";
import { useEffect ,useState} from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import {
  Menubar
} from "@/components/ui/menubar";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebaseConfig";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import { getDoc ,doc } from "firebase/firestore";
import { setUser } from "@/features/auth/authSlice";
import { clearUser } from "@/features/auth/authSlice";
import { db } from "@/firebaseConfig";
import { useSelector } from "react-redux";

const Header = ()=>{
   const [newuser, setNewuser] = useState(null);
   const [userLink , setUserLink] = useState("")
    useEffect(() => 
        {
            onAuthStateChanged(auth, setNewuser)
            setTimeout(()=>{
             setUserLink("sign in")
            },1000)
            return()=>clearTimeout()
        }
        
    , []);
    
    const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const snap = await getDoc(doc(db, "users", firebaseUser.uid));
        const name = snap.exists() ? snap.data().name : firebaseUser.displayName;
        console.log(name)
        
        dispatch(setUser({ uid: firebaseUser.uid, name, email: firebaseUser.email}));
      } else {  
        dispatch(clearUser());
      }
    });

    return unsubscribe; // cleanup
  }, [dispatch]);


const {user ,status , error} = useSelector((s) => s.auth);
        console.log(user)
    return(
        <>
<Menubar className="z-40 fixed w-full mb-10 py-6 px-7  bg-gray-50 text-black rounded-sm">
    <div className="w-full flex flex-row items-center justify-around">
        <div className="logo">
            <svg className="w-7 h-7" fill="oklch(44.3% 0.11 240.79)" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Shopee</title><path d="M15.9414 17.9633c.229-1.879-.981-3.077-4.1758-4.0969-1.548-.528-2.277-1.22-2.26-2.1719.065-1.056 1.048-1.825 2.352-1.85a5.2898 5.2898 0 0 1 2.8838.89c.116.072.197.06.263-.039.09-.145.315-.494.39-.62.051-.081.061-.187-.068-.281-.185-.1369-.704-.4149-.983-.5319a6.4697 6.4697 0 0 0-2.5118-.514c-1.909.008-3.4129 1.215-3.5389 2.826-.082 1.1629.494 2.1078 1.73 2.8278.262.152 1.6799.716 2.2438.892 1.774.552 2.695 1.5419 2.478 2.6969-.197 1.047-1.299 1.7239-2.818 1.7439-1.2039-.046-2.2878-.537-3.1278-1.19l-.141-.11c-.104-.08-.218-.075-.287.03-.05.077-.376.547-.458.67-.077.108-.035.168.045.234.35.293.817.613 1.134.775a6.7097 6.7097 0 0 0 2.8289.727 4.9048 4.9048 0 0 0 2.0759-.354c1.095-.465 1.8029-1.394 1.9449-2.554zM11.9986 1.4009c-2.068 0-3.7539 1.95-3.8329 4.3899h7.6657c-.08-2.44-1.765-4.3899-3.8328-4.3899zm7.8516 22.5981-.08.001-15.7843-.002c-1.074-.04-1.863-.91-1.971-1.991l-.01-.195L1.298 6.2858a.459.459 0 0 1 .45-.494h4.9748C6.8448 2.568 9.1607 0 11.9996 0c2.8388 0 5.1537 2.5689 5.2757 5.7898h4.9678a.459.459 0 0 1 .458.483l-.773 15.5883-.007.131c-.094 1.094-.979 1.9769-2.0709 2.0059z"/></svg>
        </div>
        <div className="navbar-desktop uppercase w-full flex gap-8 justify-end ">
        <p>
       <Link to="/shop">
       shop
       </Link>
       </p>
        <p>
       <Link to="/contact">
       contact
       </Link>
       </p>
       <p>
        {user? (<FontAwesomeIcon onClick={()=>signOut(auth)}  className="w-10 h-10" icon={faRightFromBracket} />) 
        :
        (<Link to="/signin">
       {userLink}
       </Link>
        )
        }
       
       </p>
       <div className="cartShopping ml-6">
        <div className="cart-count" style={{position:"relative"}}>
          
          <FontAwesomeIcon icon={faCartShopping} className="text-black text-md" />
          <div style={{position:'absolute',top:'-10px' , left:'10px '}} className="count m-auto w-4 h-4 bg-gray-200 rounded-[50%] flex items-center justify-center border-2 border-indigo-800">
            <p className="text-indigo-700" style={{fontSize:'10px',fontWeight:'bold'}}>1</p>
          </div>
        </div>
       
       </div>
        </div>
    </div>
    
    </Menubar>
  
        </>
    )
}
export default Header ;