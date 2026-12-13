import { useState } from 'react';
import { useCart } from '../context/CartContext';
import axios from 'axios';

export default function Checkout({ onBack }: { onBack: () => void }) {
  const { cart, removeFromCart, clearCart } = useCart();
  const [trxId, setTrxId] = useState('');
  const [message, setMessage] = useState('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleOrder = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        '/api/orders', 
        { items: cart, totalAmount: total, trxId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage('Order placed successfully! We will verify your bKash TrxID.');
      clearCart();
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Error placing order.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <button onClick={onBack} className="text-blue-600 hover:underline mb-6 flex items-center font-medium cursor-pointer">← Back to Store</button>
        
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Checkout</h2>
          
          {cart.length === 0 && !message ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <>
              {/* Cart Items List with Remove Button */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Items</h3>
                <div className="space-y-3">
                  {cart.map((item, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <div>
                        <p className="font-bold text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-500">Size: {item.variant} | Qty: {item.qty}</p>
                      </div>
                      <div className="flex items-center space-x-6">
                        <p className="font-bold text-gray-900">{item.price * item.qty} BDT</p>
                        <button 
                          onClick={() => removeFromCart(index)}
                          className="text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Amount */}
              <div className="flex justify-between items-center mb-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
                <span className="text-lg font-bold text-blue-900">Total Amount:</span>
                <span className="text-2xl font-extrabold text-green-700">{total} BDT</span>
              </div>
              
              {/* bKash Payment Box */}
              <div className="border border-gray-200 bg-gray-50 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Pay via bKash</h3>
                <p className="text-gray-700 mb-1">Send money to: <strong className="text-lg">017XXXXXXXX</strong></p>
                <p className="text-gray-500 text-sm mb-4">(Personal Account)</p>
                
                <label className="block text-sm font-medium text-gray-700 mb-2">Enter your TrxID below:</label>
                <input 
                  type="text" 
                  value={trxId} 
                  onChange={(e) => setTrxId(e.target.value)} 
                  placeholder="e.g. 9F7A2B1C" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button 
                onClick={handleOrder} 
                disabled={!trxId || cart.length === 0}
                className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Submit Order
              </button>
            </>
          )}
          
          {message && <div className="mt-6 p-4 bg-green-100 text-green-800 rounded-lg font-medium">{message}</div>}
        </div>
      </div>
    </div>
  );
}