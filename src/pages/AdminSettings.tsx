import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminSettings({ onBack }: { onBack: () => void }) {
  const [formData, setFormData] = useState({
    phone: '', email: '', address: '', facebook: '', whatsapp: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('/api/settings').then(res => setFormData(res.data));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.put('/api/settings', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to save settings.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <button onClick={onBack} className="text-blue-600 hover:underline mb-6 font-medium cursor-pointer">← Back to Home</button>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Contact Info</h1>

        {message && <div className="bg-green-100 text-green-800 p-3 rounded-md mb-4">{message}</div>}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Physical Address</label>
            <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-2 border rounded-md" rows={3} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Facebook Page Link (Optional)</label>
            <input type="text" value={formData.facebook} onChange={e => setFormData({...formData, facebook: e.target.value})} className="w-full px-4 py-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number (Optional)</label>
            <input type="text" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} className="w-full px-4 py-2 border rounded-md" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded-md hover:bg-blue-700 cursor-pointer">Save Settings</button>
        </form>
      </div>
    </div>
  );
}