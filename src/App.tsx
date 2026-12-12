// src/App.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from './context/CartContext';
import Checkout from './pages/Checkout'; // We will create this next

function App() {
  const [products, setProducts] = useState<any[]>([]);
  const { cart, addToCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data));
  }, []);

  if (showCheckout) {
    return <Checkout onBack={() => setShowCheckout(false)} />;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Agro Products</h1>
      
      <div style={{ marginBottom: '20px', padding: '10px', background: '#eee' }}>
        <strong>Cart Items: {cart.length}</strong>
        <button onClick={() => setShowCheckout(true)} style={{ marginLeft: '20px' }}>
          Go to Checkout
        </button>
      </div>

      {products.map(p => (
        <div key={p._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
          <h3>{p.name}</h3>
          <p>Supplier: {p.supplier}</p>
          <p>Price: {p.variants[0]?.price} BDT (per {p.variants[0]?.size})</p>
          <button onClick={() => addToCart(p, p.variants[0], 1)}>
            Add 1 to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;