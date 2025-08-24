import React, { useState } from 'react';
import './App.css'; // import CSS

function App() {
  let products = [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 150, rating: 4.5, image: 'https://images.philips.com/is/image/philipsconsumer/60a04af525fe4e7589acb0c90075d2d7?$pnglarge$&wid=2500' },
    { id: 2, name: 'Running Shoes', category: 'Apparel', price: 85, rating: 4.2, image: 'https://m.media-amazon.com/images/I/71074fZToFL._SY695_.jpg' },
    { id: 3, name: 'Smartwatch', category: 'Electronics', price: 300, rating: 4.8, image: 'https://gourban.in/cdn/shop/files/Beige.png?v=1749553994&width=1000' },
    { id: 4, name: 'Leather Jacket', category: 'Apparel', price: 200, rating: 4.0, image: 'https://cdn.shopify.com/s/files/1/0285/9873/0883/products/VNGJ-404-09-SL_1.jpg?v=1752280900' },
  ];

  const [search, setSearch] = useState("");

  const SearchBar = ({ onSearch }) => {
    return (
      <input
        type="text"
        placeholder="Search products..."
        value={search}  
        onChange={(e) => onSearch(e.target.value)}
        className="search-bar"
      />
    );
  };

  const payment = () => {
    alert("Payment successful ");
  };

  const addToCart = (productTitle) => {
    alert(`${productTitle} added to cart `);
  };

  // Filter products
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="product-list">
      <h1 className="head">Product Page</h1>

      {/* Search input */}
      <SearchBar onSearch={setSearch} />

   

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((data) => (
            <div key={data.id} className="product-card">
              <img src={data.image} alt={data.name} />
              <p><strong>{data.name}</strong></p>
              <p>{data.category}</p>
              <h2>${data.price}</h2>
              <p> {data.rating}</p>
              <button onClick={() => addToCart(data.name)}>Add to Cart</button>
            </div>
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>

      <button onClick={payment} className="pay-btn">Pay</button>
    </div>
  );
}

export default App;
