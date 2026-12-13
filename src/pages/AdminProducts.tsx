import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminProducts({ onBack }: { onBack: () => void }) {
    const [products, setProducts] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        category: 'fertilizer',
        supplier: '',
        size: '1 bigha',
        price: 0,
        stock: 100,
        isCreditEligible: false
    });
    const [image, setImage] = useState<File | null>(null); // State for image
    const [message, setMessage] = useState('');

    const fetchProducts = async () => {
        const res = await axios.get('/api/products');
        setProducts(res.data);
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');

            const data = new FormData();
            data.append('name', formData.name);
            data.append('category', formData.category);
            data.append('supplier', formData.supplier);
            data.append('isCreditEligible', String(formData.isCreditEligible));

            const variantsData = [{
                size: formData.size,
                price: Number(formData.price),
                stock: Number(formData.stock)
            }];
            data.append('variants', JSON.stringify(variantsData));

            if (image) {
                data.append('image', image); // Must match upload.single('image') in backend
            }

            await axios.post('/api/products', data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            setMessage('Product added successfully!');
            setFormData({ ...formData, name: '', supplier: '', price: 0 });
            setImage(null);
            fetchProducts();
        } catch (err: any) {
            setMessage(err.response?.data?.message || 'Failed to add product');
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchProducts();
        } catch (err) {
            alert("Failed to delete product");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <button onClick={onBack} className="text-blue-600 hover:underline mb-6 font-medium">← Back to Store</button>
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Products</h1>

                {message && <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6">{message}</div>}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Add Product Form */}
                    <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
                        <h2 className="text-xl font-bold mb-4">Add New Product</h2>
                        <form onSubmit={handleAddProduct} className="space-y-4">

                            {/* THIS IS THE MISSING IMAGE UPLOAD FIELD */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
                                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 border rounded-md" placeholder="e.g. Urea Fertilizer" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full px-3 py-2 border rounded-md">
                                    <option value="fertilizer">Fertilizer</option>
                                    <option value="seed">Seed</option>
                                    <option value="pesticide">Pesticide</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
                                <input type="text" required value={formData.supplier} onChange={e => setFormData({ ...formData, supplier: e.target.value })} className="w-full px-3 py-2 border rounded-md" placeholder="e.g. ACI Ltd" />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                                    <input type="text" required value={formData.size} onChange={e => setFormData({ ...formData, size: e.target.value })} className="w-full px-3 py-2 border rounded-md" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (BDT)</label>
                                    <input type="number" required value={formData.price} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} className="w-full px-3 py-2 border rounded-md" />
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" checked={formData.isCreditEligible} onChange={e => setFormData({ ...formData, isCreditEligible: e.target.checked })} className="w-4 h-4" />
                                <label className="text-sm font-medium text-gray-700">Allow Credit Sales</label>
                            </div>
                            <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 rounded-md hover:bg-green-700">Add Product</button>
                        </form>
                    </div>

                    {/* Product List */}
                    <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 text-gray-600 text-sm border-b">
                                    <th className="p-4 font-medium">Product</th>
                                    <th className="p-4 font-medium">Price</th>
                                    <th className="p-4 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {products.map(p => (
                                    <tr key={p._id}>
                                        <td className="p-4 flex items-center space-x-4">
                                            {p.imageUrl ? (
                                                <img src={p.imageUrl} alt={p.name} className="w-12 h-12 rounded object-cover border" />
                                            ) : (
                                                <div className="w-12 h-12 rounded bg-gray-200 flex items-center justify-center text-xs text-gray-500">No Img</div>
                                            )}
                                            <div>
                                                <div className="font-bold text-gray-900">{p.name}</div>
                                                <div className="text-sm text-gray-500">{p.supplier}</div>
                                            </div>
                                        </td>
                                        <td className="p-4">{p.variants[0]?.price} BDT</td>
                                        <td className="p-4">
                                            <button onClick={() => handleDelete(p._id)} className="text-red-600 hover:underline text-sm font-medium">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}