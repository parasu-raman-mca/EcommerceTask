import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api';
import { toast } from 'react-toastify';
import axios from 'axios';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await fetchProducts();
      setProducts(res.data);
    } catch (err) {
     toast.error('Failed to load products');
    }
  };

  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
       toast.error('Please login to add to cart');
        return;
      }

      await axios.post(
        `${process.env.REACT_APP_API_URL}/cart/add`,
        { productId, qty: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

     toast.success('Added to cart');
    } catch (err) {
     toast.error(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product._id} className="border rounded shadow hover:shadow-lg p-4 flex flex-col">
              <img src={product.image} alt={product.name} className="h-48 object-cover mb-4 rounded" />
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-600">{product.description}</p>
              <p className="text-xl font-bold mt-2">₹{product.price}</p>
              <button
                onClick={() => addToCart(product._id)}
                className="bg-blue-600 text-white px-4 py-2 mt-auto rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
