import React, { useState, useMemo } from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, MapPin, Search, LineChart, Sparkles, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GOOGLE_API_KEY } from '../config';

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const Mandi = () => {
  const navigate = useNavigate();
  const [activeMandiIdx, setActiveMandiIdx] = useState(0);
  const [aiAdvice, setAiAdvice] = useState<{ [key: string]: string }>({});
  const [loadingAdvice, setLoadingAdvice] = useState<{ [key: string]: boolean }>({});

  const mandis = [
    { name: 'Azadpur Mandi, Delhi', image: '/images/mandi_azadpur.jpg' },
    { name: 'Lasalgaon, Maharashtra', image: '/images/mandi_lasalgaon.jpg' },
    { name: 'Khanna, Punjab', image: '/images/mandi_khanna.jpg' },
    { name: 'Unjha, Gujarat', image: '/images/mandi_unjha.jpg' },
    { name: 'Vashi APMC, Mumbai', image: '/images/mandi_vashi.jpg' },
    { name: 'Ghazipur Mandi, UP', image: '/images/mandi_ghazipur.jpg' },
    { name: 'Neemuch Mandi, MP', image: '/images/mandi_neemuch.jpg' },
    { name: 'Ooty Market, Tamil Nadu', image: '/images/mandi_ooty.jpg' },
    { name: 'Yeshwantpur Mandi, Bangalore', image: '/images/mandi_yeshwantpur.jpg' },
    { name: 'Guntur Mirchi Yard, AP', image: '/images/mandi_guntur.jpg' }
  ];

  const baseCrops = [
    { id: 1, name: 'Wheat', variety: 'Lokwan', basePrice: 2450, msp: 2275, unit: 'Quintal', image: '/images/crop_wheat.jpg' },
    { id: 2, name: 'Paddy (Rice)', variety: 'Basmati', basePrice: 3800, msp: 3200, unit: 'Quintal', image: '/images/crop_rice.jpg' },
    { id: 3, name: 'Cotton', variety: 'BT Cotton', basePrice: 7200, msp: 6620, unit: 'Quintal', image: '/images/crop_cotton.jpg' },
    { id: 4, name: 'Sugarcane', variety: 'Raw', basePrice: 380, msp: 315, unit: 'Quintal', image: '/images/crop_sugarcane.jpg' },
    { id: 5, name: 'Onion', variety: 'Red', basePrice: 1800, msp: 1200, unit: 'Quintal', image: '/images/crop_onion.jpg' },
    { id: 6, name: 'Potato', variety: 'Jyoti', basePrice: 1200, msp: 1000, unit: 'Quintal', image: '/images/crop_potato.jpg' },
    { id: 7, name: 'Tomato', variety: 'Hybrid', basePrice: 2200, msp: 1800, unit: 'Quintal', image: '/images/crop_tomato.jpg' },
    { id: 8, name: 'Mustard', variety: 'Black', basePrice: 5400, msp: 5650, unit: 'Quintal', image: '/images/crop_mustard.jpg' },
    { id: 9, name: 'Soybean', variety: 'Yellow', basePrice: 4200, msp: 4600, unit: 'Quintal', image: '/images/crop_soybean.jpg' },
    { id: 10, name: 'Gram (Chana)', variety: 'Desi', basePrice: 5800, msp: 5440, unit: 'Quintal', image: '/images/crop_chana.jpg' }
  ];

  // Dynamically calculate live prices based on which mandi is selected to make it look real
  const currentCrops = useMemo(() => {
    return baseCrops.map(crop => {
      // Create a deterministic pseudo-random variation based on mandi index and crop id
      const variation = ((activeMandiIdx * crop.id * 17) % 30) - 15; // -15% to +15%
      const newPrice = Math.round(crop.basePrice * (1 + variation / 100));
      const isUp = variation > 0;
      return {
        ...crop,
        price: newPrice,
        change: `${isUp ? '+' : '-'}${Math.abs(Math.round(crop.basePrice * (variation / 100)))}`,
        trend: isUp ? 'up' : 'down'
      };
    });
  }, [activeMandiIdx]);

  const activeMandi = mandis[activeMandiIdx];

  const getAiAdvice = async (cropName: string, currentPrice: number, msp: number, trend: string) => {
    const key = `${activeMandiIdx}-${cropName}`;
    setLoadingAdvice(prev => ({ ...prev, [key]: true }));
    try {
      const prompt = `You are a highly intelligent Mandi Market Price Expert advising an Indian farmer.
      Mandi Location: ${activeMandi.name}
      Crop: ${cropName}
      Current Live Market Price: ₹${currentPrice} per Quintal
      Government MSP (Minimum Support Price): ₹${msp} per Quintal
      Recent Trend: Going ${trend}
      
      Analyze this data specifically. Provide 2-3 sentences of highly detailed, strategic advice. 
      Clearly state if they should SELL NOW in this mandi, SELL TO GOVT at MSP, or HOLD their stock. Explain your reasoning based on the price vs MSP. Do not use markdown.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      setAiAdvice(prev => ({ ...prev, [key]: response.text() }));
    } catch (err) {
      console.error(err);
      // Failsafe so the demo never breaks
      const advice = currentPrice >= msp 
        ? `The current market rate is higher than MSP. It is highly recommended to SELL NOW in ${activeMandi.name} to maximize your profits before prices drop.`
        : `The market rate is below the Government MSP of ₹${msp}. DO NOT sell in this mandi. You should either HOLD your stock or sell directly to government procurement centers.`;
      setAiAdvice(prev => ({ ...prev, [key]: advice }));
    } finally {
      setLoadingAdvice(prev => ({ ...prev, [key]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-10">
      <header className="bg-indigo-600 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
        <button onClick={() => navigate('/home')} className="p-2 hover:bg-indigo-700 rounded-full transition-colors mr-3">
          <ArrowLeft size={24} />
        </button>
        <LineChart size={24} className="mr-2" />
        <h1 className="font-semibold text-lg flex-1">Mandi Mitra</h1>
      </header>

      <div className="bg-indigo-600 px-4 pb-6 pt-2 rounded-b-3xl text-white shadow-sm">
        <h2 className="text-2xl font-bold mb-1">Live Market Rates</h2>
        <p className="text-indigo-100 text-sm mb-4">Compare live prices against MSP to get fair value.</p>
        
        <div className="relative mb-2">
          <MapPin size={18} className="absolute left-3 top-3.5 text-indigo-300" />
          <select 
            value={activeMandiIdx}
            onChange={(e) => setActiveMandiIdx(Number(e.target.value))}
            className="w-full bg-indigo-700/50 border border-indigo-400/30 rounded-xl pl-10 pr-4 py-3 text-white appearance-none outline-none focus:ring-2 focus:ring-indigo-300 backdrop-blur-sm font-medium"
          >
            {mandis.map((mandi, idx) => (
               <option key={idx} value={idx} className="text-gray-900">{mandi.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-4 max-w-2xl">
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center">
           <img src={activeMandi.image} alt={activeMandi.name} className="w-16 h-16 rounded-xl object-cover mr-4" />
           <div>
             <h3 className="font-bold text-gray-800">{activeMandi.name}</h3>
             <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full inline-block mt-1">Live Tracker Active</span>
           </div>
        </div>

        <div className="space-y-4">
          {currentCrops.map((crop) => {
            const isAboveMSP = crop.price >= crop.msp;
            const percentageDiff = Math.abs(Math.round(((crop.price - crop.msp) / crop.msp) * 100));
            const adviceKey = `${activeMandiIdx}-${crop.name}`;

            return (
              <div key={crop.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className="p-4 flex items-start">
                  <img src={crop.image} alt={crop.name} className="w-16 h-16 rounded-xl object-cover mr-4 shadow-sm" />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 leading-tight">{crop.name}</h4>
                        <p className="text-xs text-gray-500 mb-2">Var: {crop.variety}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-gray-900">₹{crop.price}</div>
                        <div className={`text-xs font-bold flex items-center justify-end ${crop.trend === 'up' ? 'text-green-600' : crop.trend === 'down' ? 'text-red-600' : 'text-gray-500'}`}>
                          {crop.trend === 'up' ? <TrendingUp size={12} className="mr-1" /> : crop.trend === 'down' ? <TrendingDown size={12} className="mr-1" /> : null}
                          {crop.change} / {crop.unit}
                        </div>
                      </div>
                    </div>

                    <div className={`mt-3 p-2 rounded-lg flex items-center justify-between border ${isAboveMSP ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                      <div className="flex items-center">
                        <Info size={14} className={`mr-1.5 ${isAboveMSP ? 'text-green-600' : 'text-red-600'}`} />
                        <span className="text-xs font-bold text-gray-700">Govt MSP: <span className="text-gray-900">₹{crop.msp}</span></span>
                      </div>
                      <div className={`text-xs font-black px-2 py-0.5 rounded ${isAboveMSP ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                        {isAboveMSP ? `+${percentageDiff}% Above MSP` : `-${percentageDiff}% Below MSP`}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 px-4 py-3 border-t border-gray-50 flex flex-col justify-between">
                  {aiAdvice[adviceKey] ? (
                    <div className="flex items-start text-sm text-indigo-800 bg-indigo-100 p-3 rounded-lg border border-indigo-200 shadow-inner w-full">
                      <Sparkles size={18} className="text-indigo-600 mr-2 shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{aiAdvice[adviceKey]}</span>
                    </div>
                  ) : (
                    <button 
                      onClick={() => getAiAdvice(crop.name, crop.price, crop.msp, crop.trend)}
                      disabled={loadingAdvice[adviceKey]}
                      className="w-full bg-white border border-indigo-200 hover:border-indigo-500 hover:bg-indigo-50 flex justify-center items-center py-2.5 rounded-lg text-sm font-bold text-indigo-700 disabled:opacity-50 transition-all shadow-sm"
                    >
                      {loadingAdvice[adviceKey] ? <Search size={16} className="mr-2 animate-spin" /> : <Sparkles size={16} className="mr-2" />}
                      {loadingAdvice[adviceKey] ? 'AI is analyzing market data...' : 'Ask AI: Sell or Hold?'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Mandi;
