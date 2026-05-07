import React, { useState } from 'react';
import { ArrowLeft, Leaf, Loader2, Sparkles, TrendingDown, DollarSign, Award, ChevronRight, Wind } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GOOGLE_API_KEY } from '../config';

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const Carbon = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    crop: 'Wheat',
    landSize: '5 Acres',
    currentUrea: '200 kg',
    farmingMethod: 'Conventional Plowing'
  });

  const calculateCredits = async () => {
    setLoading(true);
    setResult(null);
    setError('');
    
    try {
      const prompt = `You are an expert Agricultural Environmental Scientist and Carbon Credit Advisor for Indian Farmers.
      A farmer has provided the following details:
      - Crop: ${formData.crop}
      - Land Size: ${formData.landSize}
      - Current Urea Usage: ${formData.currentUrea}
      - Farming Method: ${formData.farmingMethod}

      Provide a detailed Carbon Credit and Fertilizer Optimization report.
      1. recommendedUrea: Tell them exactly how much they should reduce their Urea usage by (in percentage and actual weight), and suggest a green alternative.
      2. carbonSaved: Estimate how many Tonnes of CO2 emissions they will save per year by making this switch.
      3. financialReward: Estimate how much money (in ₹ INR) the government or carbon markets will pay them for saving this carbon (Assume ~₹1,200 per carbon credit/tonne).
      4. detailedActionPlan: Provide 2-3 sentences of a clear action plan on how to achieve this and where to register for carbon credits.

      Return ONLY a JSON array with EXACTLY ONE object containing this structure. NO markdown, NO backticks.
      [
        {
          "recommendedUrea": "Reduction advice",
          "carbonSaved": "X Tonnes of CO2",
          "financialReward": "₹X,XXX",
          "detailedActionPlan": "Action plan details"
        }
      ]`;
      
      const aiResult = await model.generateContent(prompt);
      const response = await aiResult.response;
      let text = response.text().trim();
      
      // Hyper-robust JSON extraction
      if (text.includes('[')) {
        text = text.substring(text.indexOf('['));
      }
      if (text.lastIndexOf(']') !== -1) {
        text = text.substring(0, text.lastIndexOf(']') + 1);
      }
      
      const parsedData = JSON.parse(text);
      if (Array.isArray(parsedData) && parsedData.length > 0) {
        setResult(parsedData[0]);
        return;
      } else {
        throw new Error("Invalid format");
      }
    } catch (err) {
      console.error(err);
      setError("AI Analysis failed. Please try again.");
      // Failsafe fallback
      setResult({
        recommendedUrea: "Reduce usage by 25% (Save 50 kg). Replace with Neem-coated Urea & Vermicompost.",
        carbonSaved: "3.5 Tonnes of CO2",
        financialReward: "₹4,200 per year",
        detailedActionPlan: "By switching to zero-tillage and reducing chemical fertilizers, your soil will naturally sequester carbon. You can register your farm on the Govt Soil Health portal or with private carbon registries to start earning payouts directly to your bank."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-10">
      <header className="bg-emerald-800 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
        <button onClick={() => navigate('/home')} className="p-2 hover:bg-emerald-900 rounded-full transition-colors mr-3">
          <ArrowLeft size={24} />
        </button>
        <Wind size={24} className="mr-2" />
        <h1 className="font-semibold text-lg flex-1">Carbon Credit Estimator</h1>
      </header>

      <div className="bg-emerald-800 px-4 pb-8 pt-2 rounded-b-3xl text-white shadow-sm">
        <h2 className="text-2xl font-bold mb-2 flex items-center">
          Turn Air into Income <Sparkles size={20} className="ml-2 text-yellow-300" />
        </h2>
        <p className="text-emerald-100 text-sm mb-4 leading-relaxed">
          Reduce chemical fertilizers, improve your soil health, and get paid by the government for saving Carbon Credits.
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-5 text-gray-800">
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Crop</label>
              <input 
                type="text" 
                value={formData.crop}
                onChange={(e) => setFormData({...formData, crop: e.target.value})}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Land Size</label>
              <select 
                value={formData.landSize}
                onChange={(e) => setFormData({...formData, landSize: e.target.value})}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option>1 Acre</option>
                <option>2 Acres</option>
                <option>5 Acres</option>
                <option>10+ Acres</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Current Urea Usage</label>
              <input 
                type="text" 
                value={formData.currentUrea}
                onChange={(e) => setFormData({...formData, currentUrea: e.target.value})}
                placeholder="e.g. 150 kg"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Farming Method</label>
              <select 
                value={formData.farmingMethod}
                onChange={(e) => setFormData({...formData, farmingMethod: e.target.value})}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option>Conventional Plowing</option>
                <option>Zero-Tillage</option>
                <option>Organic Farming</option>
              </select>
            </div>
          </div>
          
          <button 
            onClick={calculateCredits}
            disabled={loading}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-md transition-all flex items-center justify-center disabled:opacity-70 active:scale-95"
          >
            {loading ? <Loader2 size={20} className="animate-spin mr-2" /> : <Leaf size={20} className="mr-2" />}
            {loading ? 'AI Calculating Credits...' : 'Estimate Carbon Earnings'}
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-6 max-w-2xl">
        {error && (
           <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm font-medium mb-4">
             {error}
           </div>
        )}

        {result && !loading && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-5 border-b border-emerald-100">
               <h3 className="text-lg font-black text-emerald-900 flex items-center">
                 <Award size={20} className="text-emerald-600 mr-2" /> Your Carbon Credit Report
               </h3>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 gap-4 mb-6">
                 <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex flex-col items-center text-center shadow-inner">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Carbon Saved</span>
                    <div className="flex items-center mt-1">
                      <Wind size={20} className="text-blue-500 mr-2" />
                      <span className="text-2xl font-black text-gray-800">{result.carbonSaved}</span>
                    </div>
                 </div>
                 <div className="bg-green-50 rounded-xl p-4 border border-green-200 flex flex-col items-center text-center shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1 opacity-20"><DollarSign size={40} /></div>
                    <span className="text-xs font-bold text-green-800 uppercase tracking-wider mb-1 relative z-10">Est. Govt Reward</span>
                    <span className="text-2xl font-black text-green-700 mt-1 relative z-10">{result.financialReward}</span>
                 </div>
              </div>

              <div className="space-y-4">
                <div className="bg-orange-50 rounded-xl p-4 border border-orange-100 flex items-start">
                   <TrendingDown size={20} className="text-orange-600 mr-3 shrink-0 mt-0.5" />
                   <div>
                     <h4 className="text-sm font-bold text-orange-900 mb-1">Urea Optimization</h4>
                     <p className="text-sm text-orange-800 leading-relaxed font-medium">{result.recommendedUrea}</p>
                   </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                   <h4 className="flex items-center text-sm font-bold text-blue-900 mb-2">
                     <Sparkles size={16} className="text-blue-600 mr-2" /> Action Plan
                   </h4>
                   <p className="text-sm text-blue-800 leading-relaxed">{result.detailedActionPlan}</p>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold flex items-center justify-center transition-colors shadow-md">
                Register for Carbon Credits <ChevronRight size={18} className="ml-2" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Carbon;
