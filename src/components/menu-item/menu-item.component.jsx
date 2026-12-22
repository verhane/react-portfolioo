import React from "react";
import './menu-item.styles.scss';
import { useNavigate } from "react-router-dom";
// import {withRouter} from 'react-router-dom' ;


const MenuItem = ({title ,imgUrl ,size , linkUrl}) =>{
   const navigate = useNavigate();
 return(
     <div 
 className= {`${size} menu-item`} onClick={()=> navigate(linkUrl) }>

             <div className="background-image" style={{
    backgroundImage:  `url(${imgUrl})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
}}/>
                <div className="content">
                    <h1 className="title">{ title.toUpperCase() }</h1>
                    <span className="subtitle">SHOP NOW</span>
                </div>
            </div>
 )
};
export default MenuItem ;