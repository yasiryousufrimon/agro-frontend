import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';

export default function ProductDetail({ product, onBack }: { product: any, onBack: () => void }) {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();

  if (!product) return <div className="p-8 text-center">Product not found</div>;

  const isBn = i18n.language === 'bn';

  // Convert numbers to Bengali digits when language is Bengali
  const formatNumber = (num: number) => {
    return isBn ? num.toLocaleString('bn-BD') : num.toString();
  };

  const getCategoryName = (cat: string) => {
    if (cat === 'fertilizer') return t('shop.categories.fertilizer') || 'Fertilizer';
    if (cat === 'seed') return t('shop.categories.seed') || 'Seed';
    if (cat === 'pesticide') return t('shop.categories.pesticide') || 'Pesticide';
    return cat;
  };

  // Choose correct language data
  const displayName = isBn ? (product.nameBn || product.name) : product.name;
  const displayDescription = isBn ? (product.descriptionBn || product.description) : product.description;

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex-grow">
      <div className="max-w-5xl mx-auto">
        <button onClick={onBack} className="text-blue-600 hover:underline mb-6 font-medium cursor-pointer">{t('productDetail.back')}</button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="h-64 md:h-full min-h-[400px] bg-gray-100 relative">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={displayName} className="w-full h-full object-cover absolute inset-0" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 absolute inset-0">{t('shop.noImage')}</div>
              )}
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-sm font-bold text-green-600 tracking-wider uppercase mb-2">
                {getCategoryName(product.category)}
              </span>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-4">{displayName}</h1>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-gray-900">
                  {formatNumber(product.variants[0]?.price)} {t('shop.currency')}
                </span>
                <span className="text-gray-500">{t('shop.per')} {product.variants[0]?.size}</span>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{t('productDetail.description')}</h3>
                <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{displayDescription}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg mb-8 border border-gray-100">
                <div className="flex justify-between py-1">
                  <span className="text-gray-600">{t('productDetail.supplier')}:</span>
                  <span className="font-semibold text-gray-900">{product.supplier}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-600">{t('productDetail.creditAvailable')}</span>
                  <span className={`font-semibold ${product.isCreditEligible ? 'text-green-600' : 'text-red-600'}`}>
                    {product.isCreditEligible ? t('productDetail.yes') : t('productDetail.no')}
                  </span>
                </div>
              </div>

              <button onClick={() => addToCart(product, product.variants[0], 1)} className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition shadow-lg cursor-pointer text-lg">
                {t('productDetail.addToCart')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}