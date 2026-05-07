import React, { useState } from 'react';
import { ArrowLeft, Tractor, MapPin, Clock, ShieldCheck, Filter, Star, CheckCircle2, ChevronRight, Banknote, Building2, Printer, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Rentals = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Rent');
  const [view, setView] = useState<'list' | 'booking' | 'receipt'>('list');
  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);
  
  // Booking Form State
  const [address, setAddress] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [days, setDays] = useState(1);
  const [bookingId, setBookingId] = useState('');

  const getNextDate = (daysAhead: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  const equipment = [
    { id: 1, name: "Mahindra 575 DI Tractor", owner: "Ramesh Kumar", distance: "2.5 km", price: 2500, rating: 4.8, reviews: 24, image: "/images/yantra_mahindra.jpg", tag: "Available Now", date: `Today, ${getNextDate(0)}` },
    { id: 2, name: "Agri Spraying Drone (10L)", owner: "FarmTech", distance: "5.0 km", price: 1500, rating: 4.9, reviews: 56, image: "/images/yantra_drone.jpg", tag: "Operator Included", date: `Tomorrow, ${getNextDate(1)}` },
    { id: 3, name: "Mini Harvester Combine", owner: "Suresh Singh", distance: "8.2 km", price: 4500, rating: 4.5, reviews: 12, image: "/images/yantra_harvester.jpg", tag: "Book Fast", date: `Available ${getNextDate(2)}` },
    { id: 4, name: "Rotavator (7 feet)", owner: "Jagdish Farm", distance: "1.2 km", price: 1200, rating: 4.6, reviews: 34, image: "/images/yantra_rotavator.jpg", tag: "Available Now", date: `Today, ${getNextDate(0)}` },
    { id: 5, name: "John Deere 5310 Tractor", owner: "Preet Agro", distance: "4.5 km", price: 3000, rating: 4.9, reviews: 89, image: "/images/yantra_johndeere.jpg", tag: "Heavy Duty", date: `Available ${getNextDate(1)}` },
    { id: 6, name: "Seed Drill Machine", owner: "Manoj Yadav", distance: "3.0 km", price: 1000, rating: 4.4, reviews: 18, image: "/images/yantra_seeddrill.jpg", tag: "Popular", date: `Today, ${getNextDate(0)}` },
    { id: 7, name: "Laser Land Leveler", owner: "Tech Farms", distance: "6.4 km", price: 2200, rating: 5.0, reviews: 15, image: "/images/yantra_leveler.jpg", tag: "Precision Tech", date: `Available ${getNextDate(3)}` },
    { id: 8, name: "Paddy Transplanter", owner: "Kisan Sewa", distance: "4.1 km", price: 1800, rating: 4.7, reviews: 42, image: "/images/yantra_transplanter.jpg", tag: "Labor Saving", date: `Available ${getNextDate(1)}` },
    { id: 9, name: "Sugarcane Loader", owner: "Baljit Singh", distance: "9.5 km", price: 3500, rating: 4.6, reviews: 27, image: "/images/yantra_loader.jpg", tag: "Heavy Lifting", date: `Available ${getNextDate(2)}` },
    { id: 10, name: "Multi-Crop Thresher", owner: "Amit Patel", distance: "2.8 km", price: 1600, rating: 4.8, reviews: 31, image: "/images/yantra_thresher.jpg", tag: "Harvest Ready", date: `Today, ${getNextDate(0)}` }
  ];

  const startBooking = (item: any) => {
    setSelectedEquipment(item);
    // Pre-fill date with today and time with a default
    setBookingDate(new Date().toISOString().split('T')[0]);
    setBookingTime('09:00');
    setView('booking');
  };

  const confirmBooking = () => {
    if (!address.trim() || !bookingDate || !bookingTime) {
      alert("Please fill in all details: Date, Time, and Farm Location.");
      return;
    }
    setBookingId(`BKG-${Math.floor(100000 + Math.random() * 900000)}`);
    setView('receipt');
  };

  if (view === 'receipt' && selectedEquipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col p-4 sm:p-8 items-center justify-center">
        <div id="printable-receipt" className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg max-w-md w-full border border-gray-100 relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-orange-500 rounded-t-2xl"></div>
          
          <div className="flex flex-col items-center mb-6 mt-2 border-b border-gray-100 pb-4">
            <div className="bg-orange-100 p-3 rounded-full mb-2">
              <Tractor size={32} className="text-orange-600" />
            </div>
            <h1 className="text-xl font-black text-gray-800 tracking-tight">Krishi Yantra Rentals</h1>
            <p className="text-xs text-gray-500">Peer-to-Peer Farming Solutions</p>
          </div>

          <div className="flex items-center justify-center mb-4">
            <CheckCircle2 size={24} className="text-green-500 mr-2" />
            <h2 className="text-lg font-bold text-gray-800">Booking Confirmed</h2>
          </div>
          
          <div className="border border-gray-100 rounded-lg p-4 mb-6 bg-gray-50/50 text-sm">
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Booking ID:</span>
              <span className="font-bold text-gray-800">{bookingId}</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Booked On:</span>
              <span className="font-bold text-gray-800">{new Date().toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Required Date & Time:</span>
              <span className="font-bold text-gray-800">{bookingDate} at {bookingTime}</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Payment Mode:</span>
              <span className="font-bold text-orange-600">Cash on Delivery</span>
            </div>
            <div className="flex flex-col mt-2 pt-2 border-t border-gray-200">
              <span className="text-gray-500 mb-1">Farm Location:</span>
              <span className="font-medium text-gray-800 leading-tight">{address}</span>
            </div>
          </div>

          <h3 className="font-bold text-gray-800 mb-3 border-b pb-2">Rental Details</h3>
          <div className="mb-6 bg-white border border-gray-100 rounded-xl p-3 flex items-center">
             <img src={selectedEquipment.image} alt={selectedEquipment.name} className="w-12 h-12 rounded object-cover mr-3" />
             <div>
               <p className="font-bold text-sm text-gray-800">{selectedEquipment.name}</p>
               <p className="text-xs text-gray-500">Owner: {selectedEquipment.owner}</p>
             </div>
          </div>
          
          <div className="space-y-2 mb-6 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Rate per day</span>
              <span className="font-bold text-gray-800">₹{selectedEquipment.price}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration</span>
              <span className="font-bold text-gray-800">{days} Day{days > 1 ? 's' : ''}</span>
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-xl flex justify-between items-center mb-8 border border-orange-100">
            <span className="font-bold text-orange-900">Total Rent Payable</span>
            <span className="text-2xl font-black text-orange-700">₹{selectedEquipment.price * days}</span>
          </div>

          <div className="flex space-x-3 print:hidden">
            <button onClick={() => window.print()} className="flex-1 bg-white border-2 border-orange-600 text-orange-700 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-orange-50 transition-colors">
              <Printer size={18} className="mr-2" /> Print Bill
            </button>
            <button onClick={() => { setView('list'); setSelectedEquipment(null); }} className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-orange-700 transition-colors">
              Home <ChevronRight size={18} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'booking' && selectedEquipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
        <header className="bg-orange-600 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
          <button onClick={() => setView('list')} className="p-2 hover:bg-orange-700 rounded-full transition-colors mr-3">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-semibold text-lg">Confirm Booking</h1>
        </header>

        <div className="container mx-auto px-4 py-6 max-w-2xl flex-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            <div className="h-40 relative">
              <img src={selectedEquipment.image} alt={selectedEquipment.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                <h2 className="text-white font-bold text-xl">{selectedEquipment.name}</h2>
                <p className="text-orange-200 text-sm">By {selectedEquipment.owner}</p>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center bg-orange-50">
               <span className="text-sm font-bold text-orange-800">Rental Rate</span>
               <span className="text-xl font-black text-orange-600">₹{selectedEquipment.price} / day</span>
            </div>
          </div>

          {/* Booking Details Form */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Booking Details</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-1">
                  <Calendar size={16} className="text-orange-600 mr-1.5" /> Date Needed
                </label>
                <input 
                  type="date" 
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-1">
                  <Clock size={16} className="text-orange-600 mr-1.5" /> Time Needed
                </label>
                <input 
                  type="time" 
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between mb-6 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <div className="flex items-center">
                <Clock size={18} className="text-orange-600 mr-2" />
                <span className="font-bold text-gray-700">Duration (Days)</span>
              </div>
              <div className="flex items-center space-x-3 bg-white rounded-md border p-0.5 shadow-sm">
                 <button onClick={() => setDays(Math.max(1, days - 1))} className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded text-lg font-bold transition-colors">-</button>
                 <span className="font-bold w-4 text-center">{days}</span>
                 <button onClick={() => setDays(days + 1)} className="w-8 h-8 flex items-center justify-center bg-orange-100 hover:bg-orange-200 text-orange-700 rounded text-lg font-bold transition-colors">+</button>
              </div>
            </div>
            
            <div className="mb-2">
              <label className="flex items-center text-sm font-bold text-gray-700 mb-1">
                <MapPin size={16} className="text-orange-600 mr-1.5" /> Farm Location
              </label>
              <textarea 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your exact farm location for equipment delivery..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none resize-none h-20"
              />
            </div>
          </div>

          {/* Payment Section */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center mb-4">
              <Banknote size={20} className="text-green-600 mr-2" />
              <h2 className="text-lg font-bold text-gray-800">Payment Method</h2>
            </div>
            <div className="p-4 border border-green-500 bg-green-50 rounded-xl flex items-center">
              <CheckCircle2 size={20} className="text-green-600 mr-3" />
              <div>
                <p className="font-bold text-gray-800">Cash on Delivery</p>
                <p className="text-xs text-gray-500">Pay directly to the owner upon arrival</p>
              </div>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
          <div className="container mx-auto max-w-2xl">
            <button onClick={confirmBooking} className="w-full bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-xl font-bold flex justify-between items-center shadow-md transition-colors">
              <span>Confirm Booking</span>
              <span className="text-xl">₹{selectedEquipment.price * days}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: LIST ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-10">
      <header className="bg-orange-600 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
        <button onClick={() => navigate('/home')} className="p-2 hover:bg-orange-700 rounded-full transition-colors mr-3">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <h1 className="font-semibold text-lg">Krishi Yantra</h1>
        </div>
        <button className="p-2 hover:bg-orange-700 rounded-full transition-colors">
          <Filter size={20} />
        </button>
      </header>

      <div className="bg-orange-600 px-4 pb-6 pt-2 rounded-b-3xl text-white shadow-sm">
        <h2 className="text-2xl font-bold mb-1">Equipment Rental</h2>
        <p className="text-orange-100 text-sm mb-4">Rent tractors and harvesters per day.</p>
        
        <div className="flex bg-orange-700/50 p-1 rounded-xl backdrop-blur-sm">
          <button onClick={() => setActiveTab('Rent')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'Rent' ? 'bg-white text-orange-700 shadow-sm' : 'text-orange-100 hover:text-white'}`}>
            Find Equipment
          </button>
          <button onClick={() => setActiveTab('List')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'List' ? 'bg-white text-orange-700 shadow-sm' : 'text-orange-100 hover:text-white'}`}>
            List My Tractor
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-6 max-w-2xl space-y-4">
        {activeTab === 'Rent' ? (
          equipment.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-shadow">
              <div className="h-48 sm:h-auto sm:w-2/5 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <span className="bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20 shadow-sm">
                    {item.tag}
                  </span>
                </div>
              </div>
              
              <div className="p-4 sm:w-3/5 flex flex-col">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-base font-bold text-gray-800 leading-tight pr-2">{item.name}</h3>
                  <div className="flex items-center bg-orange-50 px-1.5 py-0.5 rounded text-xs font-bold text-orange-700 whitespace-nowrap">
                    <Star size={10} className="mr-0.5 fill-orange-500" /> {item.rating}
                  </div>
                </div>
                
                <p className="text-xs text-gray-500 mb-3 flex items-center">
                  By {item.owner} <span className="mx-1">•</span> {item.reviews} reviews
                </p>
                
                <div className="space-y-1.5 mb-4 mt-auto">
                  <div className="flex items-center text-xs text-gray-600">
                    <Clock size={14} className="text-blue-500 mr-2" />
                    {item.date}
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <MapPin size={14} className="text-red-400 mr-2" />
                    {item.distance}
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <ShieldCheck size={14} className="text-green-500 mr-2" />
                    Verified Owner
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
                  <div>
                    <span className="text-xl font-black text-gray-900">₹{item.price}</span>
                    <span className="text-xs text-gray-500">/day</span>
                  </div>
                  <button onClick={() => startBooking(item)} className="bg-orange-100 hover:bg-orange-600 text-orange-700 hover:text-white px-5 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tractor size={40} className="text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Turn Idle Equipment into Income</h3>
            <p className="text-sm text-gray-500 mb-6">List your tractor, drone, or harvester when you aren't using it and earn money safely through verified farmers.</p>
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl shadow-md transition-colors">
              Add Equipment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rentals;
