import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('/api/orders');
      setOrders(res.data.reverse()); // Newest first
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { paymentStatus: newStatus });
      fetchOrders(); // Refresh list
    } catch (error) {
      alert("Failed to update status");
    }
  };

  if (loading) return <div style={{ padding: '20px' }}>Loading orders...</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <button onClick={onBack} style={{ marginBottom: '20px', padding: '8px' }}>← Back to Store</button>
      <h1>Admin Dashboard - Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ccc' }}>
              <th style={{ padding: '10px' }}>Date</th>
              <th style={{ padding: '10px' }}>TrxID</th>
              <th style={{ padding: '10px' }}>Total (BDT)</th>
              <th style={{ padding: '10px' }}>Status</th>
              <th style={{ padding: '10px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>
                  {new Date(order.createdAt).toLocaleString()}
                </td>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>
                  {order.trxId || 'N/A'}
                </td>
                <td style={{ padding: '10px' }}>{order.totalAmount}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '4px',
                    backgroundColor: order.paymentStatus === 'paid' ? '#d4edda' : '#fff3cd',
                    color: order.paymentStatus === 'paid' ? '#155724' : '#856404'
                  }}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>
                  {order.paymentStatus === 'pending' ? (
                    <button 
                      onClick={() => updateStatus(order._id, 'paid')}
                      style={{ backgroundColor: 'green', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
                    >
                      Approve Payment
                    </button>
                  ) : (
                    <span style={{ color: 'gray' }}>Verified</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}