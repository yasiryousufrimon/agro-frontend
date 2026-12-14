import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function FarmingGuide({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'fertilizer' | 'seed' | 'pesticide'>('fertilizer');

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex-grow">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-green-800 mb-4">{t('guide.title')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('guide.subtitle')}</p>
        </div>

        <div className="flex justify-center space-x-2 md:space-x-8 mb-8 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('fertilizer')}
            className={`pb-4 text-lg font-bold transition ${activeTab === 'fertilizer' ? 'text-green-700 border-b-4 border-green-700' : 'text-gray-500 hover:text-green-600'}`}
          >
            🌱 {t('guide.fertilizerTab')}
          </button>
          <button 
            onClick={() => setActiveTab('seed')}
            className={`pb-4 text-lg font-bold transition ${activeTab === 'seed' ? 'text-green-700 border-b-4 border-green-700' : 'text-gray-500 hover:text-green-600'}`}
          >
            🌾 {t('guide.seedTab')}
          </button>
          <button 
            onClick={() => setActiveTab('pesticide')}
            className={`pb-4 text-lg font-bold transition ${activeTab === 'pesticide' ? 'text-green-700 border-b-4 border-green-700' : 'text-gray-500 hover:text-green-600'}`}
          >
            🐛 {t('guide.pesticideTab')}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 min-h-[400px]">
          {activeTab === 'fertilizer' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-green-600 pl-4">{t('guide.fertTitle')}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{t('guide.fertDesc')}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h3 className="font-bold text-green-900 mb-2">{t('guide.fert1Title')}</h3>
                  <p className="text-sm text-green-800">{t('guide.fert1Desc')}</p>
                </div>
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h3 className="font-bold text-green-900 mb-2">{t('guide.fert2Title')}</h3>
                  <p className="text-sm text-green-800">{t('guide.fert2Desc')}</p>
                </div>
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h3 className="font-bold text-green-900 mb-2">{t('guide.fert3Title')}</h3>
                  <p className="text-sm text-green-800">{t('guide.fert3Desc')}</p>
                </div>
              </div>
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 mt-6">
                <h3 className="font-bold text-yellow-800 mb-2">⚠️ {t('guide.fertWarningTitle')}</h3>
                <p className="text-sm text-yellow-700">{t('guide.fertWarningDesc')}</p>
              </div>
            </div>
          )}

          {activeTab === 'seed' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-green-600 pl-4">{t('guide.seedTitle')}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{t('guide.seedDesc')}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">{t('guide.seedBoroTitle')}</h3>
                  <p className="text-sm text-gray-600">{t('guide.seedBoroDesc')}</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">{t('guide.seedAmanTitle')}</h3>
                  <p className="text-sm text-gray-600">{t('guide.seedAmanDesc')}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pesticide' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-green-600 pl-4">{t('guide.pestTitle')}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{t('guide.pestDesc')}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start p-4 bg-red-50 rounded-lg border border-red-100">
                  <div className="text-2xl mr-4">🐛</div>
                  <div>
                    <h3 className="font-bold text-red-900">{t('guide.pest1Title')}</h3>
                    <p className="text-sm text-red-700 mt-1">{t('guide.pest1Desc')}</p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-red-50 rounded-lg border border-red-100">
                  <div className="text-2xl mr-4">🍂</div>
                  <div>
                    <h3 className="font-bold text-red-900">{t('guide.pest2Title')}</h3>
                    <p className="text-sm text-red-700 mt-1">{t('guide.pest2Desc')}</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 mt-6">
                <h3 className="font-bold text-blue-900 mb-2">💡 {t('guide.safeSprayTitle')}</h3>
                <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                  <li>{t('guide.safeSpray1')}</li>
                  <li>{t('guide.safeSpray2')}</li>
                  <li>{t('guide.safeSpray3')}</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}