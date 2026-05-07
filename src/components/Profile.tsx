import React, { useState, useRef } from 'react';
import { ArrowLeft, User, Mail, MapPin, Settings, History, LogOut, ChevronRight, Globe, Camera, Edit2, Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

const Profile = () => {
  const navigate = useNavigate();
  
  // Profile State
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [name, setName] = useState('Rahul Farmer');
  const [location, setLocation] = useState('Punjab, India');
  const [phone, setPhone] = useState('+91 98765 43210');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error(e);
    } finally {
      navigate('/login');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const recentScans = [
    { id: 1, crop: 'Wheat', issue: 'Leaf Rust Detected', date: 'Today, 10:30 AM', color: 'text-amber-600', bg: 'bg-amber-100', action: 'Suggested fungicide' },
    { id: 2, crop: 'Tomato', issue: 'Healthy', date: 'Yesterday', color: 'text-emerald-600', bg: 'bg-emerald-100', action: 'No action needed' },
    { id: 3, crop: 'Rice', issue: 'Brown Spot', date: '3 days ago', color: 'text-red-600', bg: 'bg-red-100', action: 'Adjusted irrigation' },
    { id: 4, crop: 'Cotton', issue: 'Aphids Attack', date: '1 week ago', color: 'text-red-600', bg: 'bg-red-100', action: 'Applied Neem Oil' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-10">
      {/* Header */}
      <header className="bg-emerald-600 text-white p-4 flex items-center shadow-md relative z-10">
        <button 
          onClick={() => navigate('/home')} 
          className="p-2 hover:bg-emerald-700 rounded-full transition-colors mr-3"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg flex-1">Farmer Profile</h1>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="p-2 hover:bg-emerald-700 rounded-full transition-colors flex items-center text-sm font-medium"
          >
            <Edit2 size={18} className="mr-1" /> Edit
          </button>
        )}
      </header>

      {/* Profile Info */}
      <div className="bg-emerald-600 pb-20 rounded-b-[40px] shadow-sm relative">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
        <div className="container mx-auto px-6 pt-6 flex flex-col items-center relative z-10">
          
          {/* Avatar Container */}
          <div className="relative mb-4">
            <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-emerald-500/30 overflow-hidden">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User size={48} className="text-emerald-300" />
              )}
            </div>
            
            {/* Edit Avatar Button */}
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <Camera size={18} className="text-emerald-600" />
            </button>
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={handleImageUpload} 
            />
          </div>

          {isEditing ? (
            <div className="w-full max-w-xs space-y-3 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/90 text-gray-800 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400 text-center font-bold"
              />
              <input 
                type="text" 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white/90 text-gray-800 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400 text-center text-sm"
              />
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white/90 text-gray-800 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400 text-center text-sm"
              />
              <div className="flex space-x-2 pt-2">
                <button onClick={() => setIsEditing(false)} className="flex-1 bg-gray-200/50 hover:bg-gray-200 text-white py-2 rounded-lg text-sm font-medium transition-colors flex justify-center items-center">
                  <X size={16} className="mr-1" /> Cancel
                </button>
                <button onClick={handleSave} className="flex-1 bg-white text-emerald-700 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-emerald-50 transition-colors flex justify-center items-center">
                  <Save size={16} className="mr-1" /> Save
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-1">{name}</h2>
              <p className="text-emerald-100 flex items-center justify-center text-sm mb-1">
                <MapPin size={14} className="mr-1" />
                {location}
              </p>
              <p className="text-emerald-200 text-xs">
                {phone}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-20 max-w-2xl space-y-6">
        {/* Contact Info Card */}
        {!isEditing && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
            <div className="flex items-center p-3 border-b border-gray-50">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mr-4">
                <Mail size={18} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Email Address</p>
                <p className="text-sm font-medium text-gray-800">farmer@krishimitra.ai</p>
              </div>
            </div>
            <div className="flex items-center p-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-4">
                <Globe size={18} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Preferred Language</p>
                <p className="text-sm font-medium text-gray-800">English (Change to Hindi/Punjabi)</p>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          </div>
        )}

        {/* Scan History */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <History size={18} className="text-emerald-500 mr-2" />
                Past History Data
              </h3>
              <p className="text-xs text-gray-500 mt-1">Record of your previous crop health checks</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {recentScans.map((scan) => (
              <div key={scan.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center">
                    <div className={`w-2.5 h-2.5 rounded-full ${scan.bg} ring-4 ring-offset-1 ring-${scan.color.replace('text-', '')}/20 mr-3`}></div>
                    <span className="text-sm font-bold text-gray-800">{scan.crop} Scan</span>
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{scan.date}</span>
                </div>
                <div className="ml-5">
                  <p className={`text-sm font-semibold mb-1 ${scan.color}`}>{scan.issue}</p>
                  <p className="text-xs text-gray-600"><span className="font-medium text-gray-500">Action taken:</span> {scan.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings & Logout */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
          <button className="w-full flex items-center p-4 hover:bg-gray-50 transition-colors rounded-t-xl border-b border-gray-50 text-left">
            <Settings size={20} className="text-gray-500 mr-4" />
            <span className="flex-1 font-medium text-gray-700">Account Settings</span>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center p-4 hover:bg-red-50 transition-colors rounded-b-xl text-left group"
          >
            <LogOut size={20} className="text-red-400 group-hover:text-red-600 mr-4 transition-colors" />
            <span className="flex-1 font-medium text-red-500 group-hover:text-red-700 transition-colors">Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
