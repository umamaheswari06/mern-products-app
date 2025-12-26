import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import './ProductCard.css';

function App() {
  // ✅ States (MUST be inside component)
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  // ✅ Fetch products
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // ✅ Add product
  const addProduct = async () => {
    if (!name || !price || !description) {
      alert('Please fill all fields');
      return;
    }

    const res = await axios.post('http://localhost:5000/api/products', {
      name,
      price,
      description
    });

    setProducts([...products, res.data]);

    // clear inputs
    setName('');
    setPrice('');
    setDescription('');
  };

  // ✅ Delete product
  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    setProducts(products.filter(p => p._id !== id));
  };

  return (
    <div className="container">
      <h1>MERN Stack Products</h1>

      {/* ✅ Add Product Form */}
      <div className="form">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button onClick={addProduct}>Add Product</button>
      </div>

      {/* ✅ Product List */}
      <ul className="product-list">
        {products.map(product => (
          <li key={product._id} className="product-item">
            <div className="product-info">
              <strong>{product.name}</strong> – ₹{product.price}
              <div>{product.description}</div>
            </div>
            <button
              className="delete-btn"
              onClick={() => deleteProduct(product._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
