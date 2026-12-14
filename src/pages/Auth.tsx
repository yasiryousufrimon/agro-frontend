import { useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next'; // Import translation hook

export default function Auth({ onBack, onLogin }: { onBack: () => void, onLogin: (user: any) => void }) {
  const { t, i18n } = useTranslation(); // Initialize translation
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        return setError(t('auth.passwordMismatch') || 'Passwords do not match!');
      }
    }

    try {
      if (isLogin) {
        const identifier = formData.phone || formData.email; 
        const res = await axios.post('/api/auth/login', { identifier, password: formData.password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        onLogin(res.data.user);
      } else {
        await axios.post('/api/auth/register', {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          password: formData.password
        });
        
        setSuccessMsg(t('auth.regSuccess') || 'Registration successful! Redirecting...');
        
        setTimeout(() => {
          setIsLogin(true);
          setSuccessMsg('');
          setFormData({ ...formData, password: '', confirmPassword: '' });
        }, 2000);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'bn' : 'en');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 relative">
      
      {/* Language Toggle Button (Top Right) */}
      <div className="absolute top-6 right-6">
        <button 
          onClick={toggleLanguage} 
          className="text-sm font-bold bg-white hover:bg-gray-100 text-gray-800 px-4 py-2 rounded-md transition cursor-pointer border border-gray-300 shadow-sm"
        >
          {i18n.language === 'en' ? 'বাংলা' : 'English'}
        </button>
      </div>

      <div className="max-w-md w-full bg-white rounded-xl shadow-md border border-gray-200 p-8 relative overflow-hidden">
        
        <button onClick={onBack} className="text-gray-500 hover:text-gray-800 mb-6 flex items-center text-sm font-medium transition cursor-pointer">
          ← {t('auth.backToStore') || 'Back to Store'}
        </button>
        
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          {isLogin ? t('auth.welcomeBack') : t('auth.createAccount')}
        </h2>
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 text-sm font-medium flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            {error}
          </div>
        )}

        {/* Success Message */}
        {successMsg && (
          <div className="bg-green-50 text-green-700 p-3 rounded-md mb-4 text-sm font-medium flex items-center animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('auth.fullName')}</label>
              <input type="text" required onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="e.g. Rahim Uddin" />
            </div>
          )}

          {/* Phone & Email Fields */}
          {isLogin ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('auth.phoneOrEmail') || 'Phone or Email'}</label>
              <input 
                type="text" 
                required 
                onChange={(e) => setFormData({ ...formData, phone: e.target.value, email: e.target.value })} 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition" 
                placeholder="017XXXXXXXX" 
              />
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('auth.phone')}</label>
                <input type="text" required onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="017XXXXXXXX" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('auth.email')}</label>
                <input type="email" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="email@example.com" />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('auth.password')}</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                required 
                onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition pr-12" 
                placeholder="Enter password"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-500 hover:text-gray-800 transition"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('auth.confirmPassword')}</label>
              <div className="relative">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  required 
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition pr-12" 
                  placeholder="Confirm password"
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-500 hover:text-gray-800 transition"
                >
                   {showConfirmPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
                </button>
              </div>
            </div>
          )}

          {isLogin && (
            <div className="flex justify-end">
              <button type="button" className="text-sm text-blue-600 hover:underline font-medium cursor-pointer">
                {t('auth.forgotPass')}
              </button>
            </div>
          )}

          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-md hover:bg-blue-700 transition mt-2 shadow-sm cursor-pointer">
            {isLogin ? t('auth.loginBtn') : t('auth.registerBtn')}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 border-t pt-4">
          {isLogin ? `${t('auth.noAccount')} ` : `${t('auth.hasAccount')} `}
          <span onClick={() => { setIsLogin(!isLogin); setError(''); setSuccessMsg(''); setShowPassword(false); setShowConfirmPassword(false); }} className="text-blue-600 font-bold cursor-pointer hover:underline">
            {isLogin ? t('auth.registerHere') : t('auth.loginHere')}
          </span>
        </p>
      </div>
    </div>
  );
}