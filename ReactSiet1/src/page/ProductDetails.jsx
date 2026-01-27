import React from 'react'
import { useParams } from 'react-router-dom'; 

const ProductDetails = () => {
    const product=[
        {id:1,name:"Laptop",price:"30000",description:"Acer lap"},
        {id:2,name:"Mouse",price:"500",description:"DELL mouse"},
        {id:3,name:"Keyboard",price:"1000",description:"Mac keybord"},
        {id:4,name:"IPhone",price:"150000",description:"IPhone 17 pro"},
    ];
    const {id}=useParams()
    const products=product.find((p)=>p.id===Number(id))

    return (
    <div>
        <h1>ProductDetails</h1>
        <h2>{products.name}</h2>
        <p>Price:{products.price}</p>
        <p>{products.description}</p>
    </div> 
  )
}

export default ProductDetails