import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from './context/CartContext';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminSettings from './pages/AdminSettings';
import Contact from './pages/Contact';
import FarmingGuide from './pages/FarmingGuide';
import Auth from './pages/Auth';
import ProductDetail from './pages/ProductDetail'; // NEW IMPORT

function App() {
  const [products, setProducts] = useState<any[]>([]);
  const { cart, addToCart } = useCart();

  const [currentView, setCurrentView] = useState<'home' | 'store' | 'contact' | 'guide'>('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null); // NEW STATE

  const [showCheckout, setShowCheckout] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showAdminProducts, setShowAdminProducts] = useState(false);
  const [showAdminSettings, setShowAdminSettings] = useState(false);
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
    setCurrentView('home');
    setSelectedProduct(null);
  };

  const goToHome = () => {
    setCurrentView('home');
    setShowCheckout(false);
    setShowAdmin(false);
    setShowAdminProducts(false);
    setShowAdminSettings(false);
    setSelectedProduct(null); // Reset product view
  };

  const goToStore = () => {
    setCurrentView('store');
    setShowCheckout(false);
    setShowAdmin(false);
    setShowAdminProducts(false);
    setShowAdminSettings(false);
    setSelectedProduct(null); // Reset product view
  };

  const goToGuide = () => {
    setCurrentView('guide');
    setShowCheckout(false);
    setShowAdmin(false);
    setShowAdminProducts(false);
    setShowAdminSettings(false);
    setSelectedProduct(null);
  };

  // --- Standalone Pages (No Navbar/Footer) ---
  if (showAuth) return <Auth onBack={goToHome} onLogin={(u) => { setUser(u); setShowAuth(false); }} />;
  if (showAdmin) return <AdminDashboard onBack={goToHome} />;
  if (showAdminProducts) return <AdminProducts onBack={goToHome} />;
  if (showAdminSettings) return <AdminSettings onBack={goToHome} />;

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

  // --- Product Detail View (Keeps Navbar) ---
  if (selectedProduct) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={goToHome}>
                <img src="/logo.png" alt="AgroMart BD Logo" className="h-10 w-auto" />
              </div>
            </div>
          </div>
        </nav>
        <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} />
      </div>
    );
  }

  // --- Main Layout (With Navbar & Footer) ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* LEFT: Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={goToHome}>
              <img src="/logo.png" alt="AgroMart BD Logo" className="h-10 w-auto" />
            </div>

            <div className="hidden md:flex flex-1 justify-center space-x-8">
              <button onClick={goToHome} className={`text-lg font-medium transition ${currentView === 'home' ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-600'}`}>Home</button>

              {user?.role !== 'admin' && (
                <button onClick={goToStore} className={`text-lg font-medium transition ${currentView === 'store' ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-600'}`}>Shop</button>
              )}

              <button onClick={() => setCurrentView('contact')} className={`text-lg font-medium transition ${currentView === 'contact' ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-600'}`}>Contact</button>

              <button onClick={() => setCurrentView('guide')} className={`text-lg font-medium transition ${currentView === 'guide' ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-600'}`}>Agri Guide</button>

              {user?.role === 'admin' && (
                <>
                  <button onClick={() => setShowAdminProducts(true)} className="text-lg font-medium text-gray-600 hover:text-purple-600 transition">Manage Products</button>
                  <button onClick={() => setShowAdmin(true)} className="text-lg font-medium text-gray-600 hover:text-gray-900 transition">Manage Orders</button>
                  <button onClick={() => setShowAdminSettings(true)} className="text-lg font-medium text-gray-600 hover:text-blue-600 transition">Settings</button>
                </>
              )}
            </div>

            <div className="flex items-center space-x-4 flex-shrink-0">
              {user ? (
                <>
                  <span className="text-gray-600 hidden sm:block border-r pr-4">Hello, <b>{user.name}</b></span>
                  <button onClick={handleLogout} className="text-gray-500 hover:text-gray-800 text-sm font-medium cursor-pointer">Logout</button>
                </>
              ) : (
                <button onClick={() => setShowAuth(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 cursor-pointer">Login / Register</button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* HOME VIEW */}
        {currentView === 'home' && (
          <div>
            <div className="bg-green-700 text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                  Quality Agriculture Inputs,<br /> Delivered to Your Doorstep.
                </h1>
                <p className="text-lg md:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                  Buy authentic fertilizers, seeds, and pesticides from trusted suppliers. We support farmers with credit options and fair prices.
                </p>
                {user?.role !== 'admin' && (
                  <button onClick={goToStore} className="bg-white text-green-800 text-lg font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition shadow-lg cursor-pointer">
                    Browse Products
                  </button>
                )}
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="text-4xl mb-4">🌱</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">100% Authentic</h3>
                  <p className="text-gray-600">Sourced directly from verified suppliers like ACI and Syngenta.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="text-4xl mb-4">🚚</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Local Delivery</h3>
                  <p className="text-gray-600">Fast delivery directly to your village or union parishad.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="text-4xl mb-4">💳</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Credit Facility</h3>
                  <p className="text-gray-600">Take inputs now, pay after your harvest with our Baki system.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STORE VIEW */}
        {currentView === 'store' && user?.role !== 'admin' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="bg-white p-4 rounded-lg shadow-sm mb-8 flex justify-between items-center border border-gray-200">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Cart Items:</span>
                <span className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full">{cart.length}</span>
              </div>
              <button onClick={() => setShowCheckout(true)} className="bg-green-600 text-white px-6 py-2 rounded-md font-medium hover:bg-green-700 transition cursor-pointer">Go to Checkout</button>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Packages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p._id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition flex flex-col">
                  {/* CLICKABLE IMAGE */}
                  <div className="h-48 w-full bg-gray-100 border-b cursor-pointer" onClick={() => setSelectedProduct(p)}>
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                    )}
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      {/* CLICKABLE TITLE */}
                      <h3 onClick={() => setSelectedProduct(p)} className="text-lg font-bold text-gray-900 mb-2 cursor-pointer hover:text-green-600 transition">{p.name}</h3>
                      <p className="text-sm text-gray-500 mb-4">Supplier: {p.supplier}</p>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-extrabold text-gray-900">{p.variants[0]?.price} BDT</span>
                        <span className="text-sm text-gray-500">per {p.variants[0]?.size}</span>
                      </div>
                      <button onClick={() => addToCart(p, p.variants[0], 1)} className="w-full bg-blue-50 text-blue-700 font-semibold py-2 rounded-lg hover:bg-blue-100 transition cursor-pointer">Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT VIEW */}
        {currentView === 'contact' && (
          <Contact />
        )}

        {currentView === 'guide' && (
          <FarmingGuide onBack={goToHome} />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 mt-12 flex flex-col items-center justify-center border-t border-gray-800">
        <div className="bg-white px-6 py-3 rounded-full mb-4 shadow-sm">
          <img src="/logo.png" alt="AgroMart BD" className="h-8 w-auto" />
        </div>
        <p className="text-sm">© 2026 AgroMart BD. Built for the farmers of Bangladesh.</p>
      </footer>
    </div>
  );
}

export default App;