import React, { useState } from 'react'
import ProductList from '../components/ProductList'
import generateProductRecommendation from '../services/ai.service'
import { products } from '../data/products';

function Home() {
  const [input, setInput]=useState("");
  const [recProducts, setRecProducts]=useState([]);
  const recommendations = async ()=>{
    const recommended = await generateProductRecommendation(input)
    console.log("Recommendations:", recommended);
    const filteredProducts = products.filter(p=>recommended.recommendedProductIds.includes(p.id));
    setRecProducts(filteredProducts);
    console.log("Recommended Products:", filteredProducts);
  }
  return (
    <div>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={recommendations}>Get Recommendations</button>
      {recProducts.length>0 && (
        <div>
          <h2>Recommended Products:</h2>
          {recProducts.map(product=>(
            <div key={product.id}>
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Category: {product.category}</p>
        </div>
      ))}
    </div>
  )
  
}
  {!input && <ProductList />}
  </div>
  )
}

export default Home
