import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from './context/CartContext';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts'; // Import the new page
import Auth from './pages/Auth';

function App() {
  const [products, setProducts] = useState<any[]>([]);
  const { cart, addToCart } = useCart();
  
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showAdminProducts, setShowAdminProducts] = useState(false); // New State
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data));
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (showAuth) return <Auth onBack={() => setShowAuth(false)} onLogin={(u) => { setUser(u); setShowAuth(false); }} />;
  if (showAdmin) return <AdminDashboard onBack={() => setShowAdmin(false)} />;
  if (showAdminProducts) return <AdminProducts onBack={() => setShowAdminProducts(false)} />; // New Route

  if (showCheckout) {
    if (!user) {
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Please login to place an order</h2>
          <button onClick={() => setShowAuth(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Go to Login</button>
        </div>
      );
    }
    return <Checkout onBack={() => setShowCheckout(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-2xl font-bold text-green-700">AgroMart BD</h1>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-gray-600 hidden sm:block">Hello, <b>{user.name}</b></span>
                  <button onClick={handleLogout} className="text-gray-500 hover:text-gray-800 text-sm font-medium">Logout</button>
                </>
              ) : (
                <button onClick={() => setShowAuth(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">Login / Register</button>
              )}
              
              {/* Show Admin buttons ONLY if user role is admin */}
              {user?.role === 'admin' && (
                <>
                  <button onClick={() => setShowAdminProducts(true)} className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700">Products</button>
                  <button onClick={() => setShowAdmin(true)} className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-900">Orders</button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-4 rounded-lg shadow-sm mb-8 flex justify-between items-center border border-gray-200">
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">Cart Items:</span>
            <span className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full">{cart.length}</span>
          </div>
          <button onClick={() => setShowCheckout(true)} className="bg-green-600 text-white px-6 py-2 rounded-md font-medium hover:bg-green-700 transition">Go to Checkout</button>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Packages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p._id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{p.name}</h3>
                <p className="text-sm text-gray-500 mb-4">Supplier: {p.supplier}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-extrabold text-gray-900">{p.variants[0]?.price} BDT</span>
                  <span className="text-sm text-gray-500">per {p.variants[0]?.size}</span>
                </div>
                <button 
                  onClick={() => addToCart(p, p.variants[0], 1)}
                  className="w-full bg-blue-50 text-blue-700 font-semibold py-2 rounded-lg hover:bg-blue-100 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;