import React from "react";
import SHOP_DATA from "./shop.data";
import  CollectionPreview  from  '../../preview-collection/preview-collection.component'

class Shop extends React.Component {
    constructor(props){
        super(props) ;
        this.state ={
            collection:SHOP_DATA
        }
    }
    render(){
        const collections = this.state
        return(
            <div className="shop-page">
              {this.state.collection.map(({title , items }) => (
                <CollectionPreview title={title}  items={items} />
              ))}
            </div>
        )
    }
}
export default Shop ;