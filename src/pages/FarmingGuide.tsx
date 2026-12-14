import { useState } from 'react';

export default function FarmingGuide({ onBack }: { onBack: () => void }) {
    const [activeTab, setActiveTab] = useState<'fertilizer' | 'seed' | 'pesticide'>('fertilizer');

    return (
        <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex-grow">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-green-800 mb-4">Farming Guide</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Essential knowledge for Bangladeshi farmers. Learn when to use fertilizers, how to protect your crops, and which seeds to choose for a better harvest.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center space-x-2 md:space-x-8 mb-8 border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('fertilizer')}
                        className={`pb-4 text-lg font-bold transition ${activeTab === 'fertilizer' ? 'text-green-700 border-b-4 border-green-700' : 'text-gray-500 hover:text-green-600'}`}
                    >
                        🌱 Fertilizer Guide
                    </button>
                    <button
                        onClick={() => setActiveTab('seed')}
                        className={`pb-4 text-lg font-bold transition ${activeTab === 'seed' ? 'text-green-700 border-b-4 border-green-700' : 'text-gray-500 hover:text-green-600'}`}
                    >
                        🌾 Seed Selection
                    </button>
                    <button
                        onClick={() => setActiveTab('pesticide')}
                        className={`pb-4 text-lg font-bold transition ${activeTab === 'pesticide' ? 'text-green-700 border-b-4 border-green-700' : 'text-gray-500 hover:text-green-600'}`}
                    >
                        🐛 Pest Control
                    </button>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 min-h-[400px]">

                    {/* FERTILIZER TAB */}
                    {activeTab === 'fertilizer' && (
                        <div className="space-y-8 animate-fade-in">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-green-600 pl-4">When do you need Fertilizer?</h2>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Crops need different nutrients at different stages of growth. Applying fertilizer at the right time ensures maximum yield.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                                    <h3 className="font-bold text-green-900 mb-2">1. Urea (Nitrogen)</h3>
                                    <p className="text-sm text-green-800">Apply 2-3 times during the growing phase (vegetative stage). It helps leaves and stems grow strong and green.</p>
                                </div>
                                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                                    <h3 className="font-bold text-green-900 mb-2">2. TSP (Phosphorus)</h3>
                                    <p className="text-sm text-green-800">Apply at the time of land preparation (before planting). It helps roots develop deeply and strongly.</p>
                                </div>
                                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                                    <h3 className="font-bold text-green-900 mb-2">3. MOP (Potassium)</h3>
                                    <p className="text-sm text-green-800">Apply during the flowering and fruiting stage. It increases disease resistance and improves the quality of the crop.</p>
                                </div>
                            </div>

                            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 mt-6">
                                <h3 className="font-bold text-yellow-800 mb-2">⚠️ Important Warning</h3>
                                <p className="text-sm text-yellow-700">Do not apply Urea on wet leaves in strong sunlight. It will burn the plant. Always apply fertilizer to the soil.</p>
                            </div>
                        </div>
                    )}

                    {/* SEED TAB */}
                    {activeTab === 'seed' && (
                        <div className="space-y-8 animate-fade-in">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-green-600 pl-4">How to choose the right Seed?</h2>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Using high-quality, certified seeds can increase your yield by up to 20%. Always buy from verified suppliers.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <h3 className="font-bold text-gray-900 mb-2">Boro Season (Winter)</h3>
                                    <p className="text-sm text-gray-600">Plant seeds like BRRI Dhan28 or BRRI Dhan29. These require cold weather and heavy irrigation.</p>
                                </div>
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <h3 className="font-bold text-gray-900 mb-2">Aman Season (Monsoon)</h3>
                                    <p className="text-sm text-gray-600">Plant seeds like BRRI Dhan49 or BRRI Dhan51. These are flood-tolerant and depend on monsoon rain.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PESTICIDE TAB */}
                    {activeTab === 'pesticide' && (
                        <div className="space-y-8 animate-fade-in">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-green-600 pl-4">Pest & Pesticide Control</h2>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Pests can destroy a whole season's hard work in days. Learn to identify the problem early.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start p-4 bg-red-50 rounded-lg border border-red-100">
                                    <div className="text-2xl mr-4">🐛</div>
                                    <div>
                                        <h3 className="font-bold text-red-900">Stem Borer (Rice)</h3>
                                        <p className="text-sm text-red-700 mt-1">Signs: Dead hearts in the field. Solution: Use Cartap Hydrochloride or apply pheromone traps.</p>
                                    </div>
                                </div>
                                <div className="flex items-start p-4 bg-red-50 rounded-lg border border-red-100">
                                    <div className="text-2xl mr-4">🍂</div>
                                    <div>
                                        <h3 className="font-bold text-red-900">Late Blight (Potato)</h3>
                                        <p className="text-sm text-red-700 mt-1">Signs: Dark spots on leaves during fog. Solution: Spray Mancozeb or Metalaxyl before it spreads.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 mt-6">
                                <h3 className="font-bold text-blue-900 mb-2">💡 Safe Spraying Rules</h3>
                                <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                                    <li>Always wear a mask and gloves when spraying.</li>
                                    <li>Spray early in the morning or late afternoon.</li>
                                    <li>Do not spray right before rain.</li>
                                </ul>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}