import React from "react";
import './preview-collection.styles.scss';
import CollectionItem from "../collection-item/collection-item.component";

const CollectionPreview = ({title, items}) => (
    <div className="my-10">
        <h1 className="text-2xl font-bold tracking-wide my-4">{title.toUpperCase()}</h1>
        <div className="flex flex-wrap" style={{ display: "flex", justifyContent: "space-around"}}>
            {items.filter((item ,indx) => indx <4).map(({name ,imageUrl , price ,id}) =>(
               <CollectionItem  name={name} imgUrl={imageUrl} price={price} key={id}/>
            ))} 
        </div>
    </div>
);
export default CollectionPreview 