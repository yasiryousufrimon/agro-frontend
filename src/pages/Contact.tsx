import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Contact() {
  const [info, setInfo] = useState<any>(null);

  useEffect(() => {
    axios.get('/api/settings').then(res => setInfo(res.data));
  }, []);

  if (!info) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex-grow">
      <div className="max-w-6xl mx-auto">
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* LEFT SIDE: Brand Story */}
            <div className="bg-green-700 p-10 lg:p-16 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-green-600 opacity-50"></div>
              
              <div className="relative z-10">
                <h1 className="text-4xl font-extrabold mb-6 leading-tight">Why Farmers Trust<br />AgroMart BD.</h1>
                <p className="text-green-100 text-lg mb-8 leading-relaxed">
                  We are not just an online shop. We are your partner in growth. We guarantee 100% authentic products, fair prices, and real support for our farming community.
                </p>
                
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center">
                    <span className="bg-green-500 p-1.5 rounded-full mr-3">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </span>
                    <span className="font-medium">Direct from verified suppliers (ACI, Syngenta)</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-green-500 p-1.5 rounded-full mr-3">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </span>
                    <span className="font-medium">Baki (Credit) system available for harvest time</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-green-500 p-1.5 rounded-full mr-3">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </span>
                    <span className="font-medium">Fast delivery right to your village</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* RIGHT SIDE: Contact Information */}
            <div className="p-10 lg:p-16 bg-white flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h2>
              <p className="text-gray-500 mb-8">Have questions about a product or your order? We are here to help.</p>

              <div className="space-y-6">
                {/* Phone Card */}
                <div className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition group cursor-default">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg mr-4 group-hover:bg-blue-600 group-hover:text-white transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Call Us Directly</h3>
                    <p className="text-gray-600 font-medium mt-1">{info.phone}</p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition group cursor-default">
                  <div className="bg-green-100 text-green-600 p-3 rounded-lg mr-4 group-hover:bg-green-600 group-hover:text-white transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Email Support</h3>
                    <p className="text-gray-600 font-medium mt-1">{info.email}</p>
                  </div>
                </div>

                {/* Address Card */}
                <div className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition group cursor-default">
                  <div className="bg-orange-100 text-orange-600 p-3 rounded-lg mr-4 group-hover:bg-orange-600 group-hover:text-white transition">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Our Location</h3>
                    <p className="text-gray-600 font-medium mt-1">{info.address}</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              {info.whatsapp && (
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <a 
                    href={`https://wa.me/${info.whatsapp.replace(/\D/g,'')}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-full flex justify-center items-center bg-[#25D366] text-white font-bold py-3 rounded-lg hover:bg-[#20b858] transition shadow-sm"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}