// src/pages/Checkout.tsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import axios from 'axios';

export default function Checkout({ onBack }: { onBack: () => void }) {
  const { cart, clearCart } = useCart();
  const [trxId, setTrxId] = useState('');
  const [message, setMessage] = useState('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleOrder = async () => {
    try {
      await axios.post('/api/orders', {
        items: cart,
        totalAmount: total,
        trxId: trxId
      });
      setMessage('Order placed successfully! We will verify your bKash TrxID.');
      clearCart();
    } catch (err) {
      setMessage('Error placing order. Check console.');
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={onBack}>← Back to Products</button>
      <h2>Checkout</h2>
      
      {cart.length === 0 && !message ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <p>Total Amount: <b>{total} BDT</b></p>
          
          <div style={{ border: '1px solid black', padding: '15px', margin: '20px 0', maxWidth: '400px' }}>
            <h3>Pay via bKash</h3>
            <p>Send money to: <b>017XXXXXXXX</b> (Personal)</p>
            <p>Enter your TrxID below:</p>
            <input 
              type="text" 
              value={trxId} 
              onChange={(e) => setTrxId(e.target.value)} 
              placeholder="e.g. 9F7A2B1C" 
              style={{ padding: '8px', width: '100%', marginBottom: '10px' }}
            />
          </div>

          <button 
            onClick={handleOrder} 
            disabled={!trxId || cart.length === 0}
            style={{ padding: '10px 20px', fontSize: '16px' }}
          >
            Submit Order
          </button>
        </>
      )}
      
      {message && <p style={{ color: 'green', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
}