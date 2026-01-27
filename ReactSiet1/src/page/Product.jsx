import React from 'react'
import {Link} from 'react-router-dom'

const Product = () => {

    const product=[
        {id:1,name:"Laptop",price:"30000"},
        {id:2,name:"Mouse",price:"500"},
        {id:3,name:"Keyboard",price:"1000"},
        {id:4,name:"IPhone",price:"150000"},
    ]
    return (
    <div>
        <h1>Products</h1>
        {product.map((products)=>(
            <div key={products.id}>
                <h4>{products.name}</h4>
                <h5>{products.price}</h5>
                <Link to={`/product/${products.id}`}>
                View Details
                </Link>
            </div>
        ))}
    </div>
  )
}

export default Product