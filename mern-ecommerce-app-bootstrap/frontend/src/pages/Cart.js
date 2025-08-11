import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

function Cart() {
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/cart`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setCart(res.data);
    } catch (err) {
      toast.error('Failed to load cart');
    }
  };

  const removeItem = async (productId) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/cart/remove/${productId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      toast.success('Item removed');
      loadCart();
    } catch (err) {
      toast.error('Failed to remove item');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Product</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Quantity</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cart.items.map(item => (
              <tr key={item.productId._id}>
                <td className="border p-2">{item.productId.name}</td>
                <td className="border p-2">₹{item.productId.price}</td>
                <td className="border p-2">{item.qty}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => removeItem(item.productId._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Cart;
