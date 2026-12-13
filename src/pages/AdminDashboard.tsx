import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('/api/orders');
      setOrders(res.data.reverse());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { paymentStatus: newStatus });
      fetchOrders();
    } catch (error) {
      alert("Failed to update status");
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="text-blue-600 hover:underline mb-6 font-medium">← Back to Store</button>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden overflow-x-auto">
          {orders.length === 0 ? (
            <p className="p-8 text-center text-gray-500">No orders found.</p>
          ) : (
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm border-b border-gray-200">
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Farmer Details</th>
                  <th className="p-4 font-medium">TrxID</th>
                  <th className="p-4 font-medium">Total</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="p-4 text-gray-700 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-4">
                      {/* Show farmer name and phone */}
                      <div className="font-bold text-gray-900">{order.farmer?.name || 'Unknown'}</div>
                      <div className="text-sm text-gray-500">{order.farmer?.phone || 'No Phone'}</div>
                    </td>
                    <td className="p-4 font-bold text-gray-900">{order.trxId || 'N/A'}</td>
                    <td className="p-4 text-gray-700 font-medium">{order.totalAmount} BDT</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.paymentStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      {order.paymentStatus === 'pending' ? (
                        <button onClick={() => updateStatus(order._id, 'paid')} className="bg-green-600 text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-green-700">
                          Approve
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm font-medium">Verified</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}