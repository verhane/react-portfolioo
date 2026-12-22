import React from "react";
import './diretory.styles.scss';
import MenuItem from "../menu-item/menu-item.component";
class Directory extends React.Component {
    constructor(){
        super() ;
        this.state ={
            sections:[
                {
                    title:'watches',
                    imgUrl:'/images/3.jpg',
                    id: 1 ,
                    linkUrl:'watches'
                },
                {
                    title:'daraa',
                    imgUrl:'/images/dar1.jpg',
                    id: 2 ,
                    linkUrl:'dara3a'
                },
                {
                    title:'hats',
                    imgUrl:'/images/dar2.jpg',
                    id: 3,
                    linkUrl:''
                },
                {
                    title:'hats',
                    imgUrl:'/images/wathch1.jpg',
                    id: 4 ,
                    size:'large',
                    linkUrl:''
                },
                {
                    title:'hats',
                    imgUrl:'/images/watch2.jpg',
                    id: 5,
                    size:'large',
                    linkUrl:' '
                },

            ] 
        }
    }
    render(){
        return(
            <div className="directory-menu">
                {this.state.sections.map(({title,id,imgUrl,size ,linkUrl}) =>(
                    <MenuItem title={title} id={id} imgUrl={imgUrl} size={size} linkUrl={linkUrl} />
                ))}
            
          </div>
        )
    }
}
export default Directory