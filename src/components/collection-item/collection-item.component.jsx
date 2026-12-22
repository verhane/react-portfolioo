import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import './collection-item.styles.scss';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";
const CollectionItem = ({name , id, imgUrl ,price}) =>(
  
 
    <Card className="w-60 mb-7">
  <CardHeader>
        <div className="rounded-lg " style={{backgroundImage:`url(${imgUrl})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
 width: "200px",
    height: "200px",
    margin: "auto"
 }}/>
      </CardHeader>
  <CardContent>
    
    <div className="flex flex-row justify-between">
        <span className="name">{name}</span>
        <span className="price">{price}</span>
    </div>

  </CardContent>
  <CardFooter >
    <Button className="w-full">
      
      <div> 
      Add to cart
      </div>
     
    </Button>
  </CardFooter>
</Card>
    
);

export default CollectionItem ;