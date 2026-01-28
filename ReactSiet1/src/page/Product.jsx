import React from 'react'
import {Link} from 'react-router-dom'
import { useEffect ,useState} from 'react'

const Product = () => {

    const [product,setProduct]=useState([])
    //above return func only we use useEffect
    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products`)
  .then((response) => response.json())
  .then((data) => setProduct(data));
    },[])
    // const product=[
    //     {id:1,name:"Laptop",price:"30000"},
    //     {id:2,name:"Mouse",price:"500"},
    //     {id:3,name:"Keyboard",price:"1000"},
    //     {id:4,name:"IPhone",price:"150000"},
    // ]
    return (
    <div>
        <h1>Products</h1>
        {product.map((products)=>(
            <div key={products.id} style={{border:'1px solid black',margin:'10px',padding:'10px'}}>
                <h4>{products.title}</h4>
                <h5>{products.price}</h5>
                <h5>{products.description}</h5>
                <Link to={`/product/${products.id}`}>
                View Details
                </Link>
            </div>
        ))}
    </div>
  )
}

export default Product