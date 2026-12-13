import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from './context/CartContext';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [products, setProducts] = useState<any[]>([]);
  const { cart, addToCart } = useCart();
  
  // Navigation state
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data));
  }, []);

  // 1. Show Admin Dashboard
  if (showAdmin) {
    return <AdminDashboard onBack={() => setShowAdmin(false)} />;
  }

  // 2. Show Checkout Page
  if (showCheckout) {
    return <Checkout onBack={() => setShowCheckout(false)} />;
  }

  // 3. Show Main Store
  return (
    <div style={{ padding: '20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Agro Products</h1>
        <button 
          onClick={() => setShowAdmin(true)}
          style={{ padding: '8px 16px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
        >
          Admin View
        </button>
      </div>
      
      <div style={{ marginBottom: '20px', padding: '10px', background: '#eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>Cart Items: {cart.length}</strong>
        <button 
          onClick={() => setShowCheckout(true)} 
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Go to Checkout
        </button>
      </div>

      {products.map(p => (
        <div key={p._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px' }}>
          <h3>{p.name}</h3>
          <p>Supplier: {p.supplier}</p>
          <p>Price: <b>{p.variants[0]?.price} BDT</b> (per {p.variants[0]?.size})</p>
          <button 
            onClick={() => addToCart(p, p.variants[0], 1)}
            style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Add 1 to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;