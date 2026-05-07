import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, ScanLine, CloudSun, User, Sprout, Leaf, ArrowRight, ShieldCheck, ShoppingCart, Tractor, LineChart, ShieldAlert } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Talk to KrishiMitra AI",
      description: "Ask questions, get farming advice, and solve crop problems instantly.",
      icon: <MessageSquare size={32} className="text-green-600" />,
      color: "bg-green-100",
      path: "/chatbot"
    },
    {
      title: "Scan Your Plant",
      description: "Upload a photo of your crop to detect diseases and get treatment recommendations.",
      icon: <ScanLine size={32} className="text-emerald-600" />,
      color: "bg-emerald-100",
      path: "/scan"
    },
    {
      title: "Seed AI Analyzer",
      description: "Upload a photo of seeds to predict germination rate and check quality.",
      icon: <Sprout size={32} className="text-teal-600" />,
      color: "bg-teal-100",
      path: "/seed"
    },
    {
      title: "Fasal Bima Claim AI",
      description: "Upload a photo of damaged crops to instantly calculate your insurance claim amount.",
      icon: <ShieldAlert size={32} className="text-red-600" />,
      color: "bg-red-100",
      path: "/bima"
    },
    {
      title: "Carbon Credit Estimator",
      description: "Optimize fertilizer use and get paid by the Govt for saving carbon emissions.",
      icon: <Leaf size={32} className="text-emerald-600" />,
      color: "bg-emerald-100",
      path: "/carbon"
    },
    {
      title: "Weather Advisory",
      description: "Check local weather conditions and get personalized farming alerts.",
      icon: <CloudSun size={32} className="text-cyan-600" />,
      color: "bg-cyan-100",
      path: "/weather"
    },
    {
      title: "Yojana Matcher",
      description: "Find free government subsidies and schemes based on your profile.",
      icon: <ShieldCheck size={32} className="text-blue-600" />,
      color: "bg-blue-100",
      path: "/schemes"
    },
    {
      title: "Smart Agri-Store",
      description: "Order seeds and fertilizers online with 1-click Cash on Delivery.",
      icon: <ShoppingCart size={32} className="text-orange-600" />,
      color: "bg-orange-100",
      path: "/store"
    },
    {
      title: "Krishi Yantra Rentals",
      description: "Rent expensive tractors and drones from local farmers by the hour.",
      icon: <Tractor size={32} className="text-purple-600" />,
      color: "bg-purple-100",
      path: "/rentals"
    },
    {
      title: "Mandi Mitra",
      description: "Live market rates for crops with AI-powered selling advice.",
      icon: <LineChart size={32} className="text-indigo-600" />,
      color: "bg-indigo-100",
      path: "/mandi"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-10">
      {/* Header / Hero Section */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-800 text-white pb-16 rounded-b-[40px] shadow-lg relative overflow-hidden">
        {/* Abstract pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        <div className="container mx-auto px-6 pt-10 relative z-10">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-2">
              <div className="bg-white p-2 rounded-full shadow-sm">
                <Sprout size={28} className="text-green-600" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">KrishiMitra</h1>
            </div>
            <button 
              onClick={() => navigate('/profile')}
              className="p-2 hover:bg-white/20 rounded-full transition-colors flex items-center justify-center"
              title="Profile"
            >
              <User size={22} />
            </button>
          </div>

          <div className="mt-8">
            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-medium mb-4 backdrop-blur-sm border border-white/30">
              Smart Farming Assistant
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
              Empowering Farmers <br/>with AI
            </h2>
            <p className="text-green-50 max-w-md text-lg opacity-90">
              Your digital companion for healthier crops, better yields, and smarter agriculture decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content - Quick Actions */}
      <div className="container mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              onClick={() => navigate(feature.path)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer group flex flex-col h-full transform hover:-translate-y-1"
            >
              <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 mb-6 flex-grow">{feature.description}</p>
              <div className="flex items-center text-green-600 font-semibold text-sm mt-auto">
                <span>Try it now</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div className="container mx-auto px-6 mt-12">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex items-start">
            <div className="bg-blue-50 p-3 rounded-full mr-4 shrink-0">
              <ShieldCheck size={24} className="text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Trusted by 10,000+ Farmers</h3>
              <p className="text-gray-500 text-sm">
                KrishiMitra uses advanced AI to analyze your crop issues with 95% accuracy. All your data is kept secure and private.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;