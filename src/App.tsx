import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h1>Agro Products</h1>
      {products.map(p => (
        <div key={p._id}>{p.name} - {p.variants?.[0]?.price} BDT</div>
      ))}
    </div>
  );
}
export default App;