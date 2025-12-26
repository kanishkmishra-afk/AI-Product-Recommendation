import React from 'react'
import { products } from '../data/products'

function ProductList() {
  return (
    <div>
      {/* Product list implementation */}
      {products.map(product => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductList
