import React from 'react'
import { useEffect ,useState} from 'react';
import { useParams } from 'react-router-dom'; 

const ProductDetails = () => {
    // const product=[
    //     {id:1,name:"Laptop",price:"30000",description:"Acer lap"},
    //     {id:2,name:"Mouse",price:"500",description:"DELL mouse"},
    //     {id:3,name:"Keyboard",price:"1000",description:"Mac keybord"},
    //     {id:4,name:"IPhone",price:"150000",description:"IPhone 17 pro"},
    // ];
    const [products,setProduct]=useState({})
    const {id}=useParams()
    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products/${id}`)
  .then((response) => response.json())
  .then((data) =>setProduct(data));
    },[])
   // const products=product.find((p)=>p.id===Number(id))

    return (
    <div>
        <h1>ProductDetails</h1>
        <h2>{products.title}</h2>
        <p>Price:{products.price}</p>
        <p>{products.description}</p>
        <p>{products.category}</p>
        
    </div> 
  )
}

export default ProductDetails