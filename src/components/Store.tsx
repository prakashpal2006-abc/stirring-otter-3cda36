import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Search, Package, Plus, CheckCircle2, Trash2, Printer, ChevronRight, CreditCard, Banknote, MapPin, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Store = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<'store' | 'cart' | 'checkout' | 'receipt'>('store');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<{id: number, quantity: number}[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  // Checkout Form State
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'Card'>('COD');

  const products = [
    // FERTILIZERS
    { id: 1, name: "IFFCO Neem Coated Urea (45kg)", brand: "IFFCO", price: 266, originalPrice: 266, image: "/images/fert_urea.jpg", category: "Fertilizers", tag: "Govt Subsidized" },
    { id: 2, name: "IFFCO DAP Fertilizer (50kg)", brand: "IFFCO", price: 1350, originalPrice: 1500, image: "/images/fert_dap.jpg", category: "Fertilizers", tag: "High Yield" },
    { id: 3, name: "Mahadhan NPK 19:19:19 (1kg)", brand: "Mahadhan", price: 250, originalPrice: 280, image: "/images/fert_npk.jpg", category: "Fertilizers", tag: "Fast Action" },
    { id: 4, name: "Zinc Sulfate 33% (5kg)", brand: "Aries Agro", price: 350, originalPrice: 400, image: "/images/fert_zinc.jpg", category: "Fertilizers", tag: "Micronutrient" },
    { id: 5, name: "IFFCO NPK 12:32:16 (50kg)", brand: "IFFCO", price: 1450, originalPrice: 1600, image: "/images/fert_npk12.jpg", category: "Fertilizers", tag: "Essential" },
    { id: 6, name: "Muriate of Potash MOP (50kg)", brand: "IPL", price: 1700, originalPrice: 1850, image: "/images/fert_mop.jpg", category: "Fertilizers", tag: "Root Health" },

    // PESTICIDES
    { id: 7, name: "FMC Coragen Insecticide (150ml)", brand: "FMC", price: 1800, originalPrice: 2000, image: "/images/pest_coragen.jpg", category: "Pesticides", tag: "Pest Control" },
    { id: 8, name: "Bayer Roundup Herbicide (1L)", brand: "Bayer", price: 600, originalPrice: 700, image: "/images/pest_roundup.jpg", category: "Pesticides", tag: "Weed Control" },
    { id: 9, name: "Katra Neem Oil Extract (1L)", brand: "Katra", price: 450, originalPrice: 550, image: "/images/pest_neem.jpg", category: "Pesticides", tag: "Organic" },
    { id: 10, name: "Syngenta Alika Insecticide (100ml)", brand: "Syngenta", price: 420, originalPrice: 480, image: "/images/pest_alika.jpg", category: "Pesticides", tag: "Broad Spectrum" },
    { id: 11, name: "Tata Mida Imidacloprid (250ml)", brand: "Tata Rallis", price: 380, originalPrice: 450, image: "/images/pest_mida.jpg", category: "Pesticides", tag: "Systemic" },
    { id: 12, name: "UPL Phoskill Insecticide (500ml)", brand: "UPL", price: 550, originalPrice: 650, image: "/images/pest_phoskill.jpg", category: "Pesticides", tag: "Quick Action" },

    // SEEDS
    { id: 13, name: "Pusa Basmati Seeds (10kg)", brand: "Pusa", price: 850, originalPrice: 950, image: "/images/seed_rice.jpg", category: "Seeds", tag: "Premium Quality" },
    { id: 14, name: "Pioneer Hybrid Corn Seeds (5kg)", brand: "Pioneer", price: 1200, originalPrice: 1400, image: "/images/seed_corn.jpg", category: "Seeds", tag: "High Yield" },
    { id: 15, name: "Nuziveedu BT Cotton Seeds (450g)", brand: "Nuziveedu", price: 730, originalPrice: 800, image: "/images/seed_cotton.jpg", category: "Seeds", tag: "Pest Resistant" },
    { id: 16, name: "Syngenta Tomato Seeds (10g)", brand: "Syngenta", price: 350, originalPrice: 420, image: "/images/seed_tomato.jpg", category: "Seeds", tag: "Disease Tolerant" },
    { id: 17, name: "Advanta Mustard Seeds (1kg)", brand: "Advanta", price: 280, originalPrice: 320, image: "/images/seed_mustard.jpg", category: "Seeds", tag: "High Oil Content" },
    { id: 18, name: "Premium Wheat Seeds (40kg)", brand: "Mahabeej", price: 1600, originalPrice: 1800, image: "/images/seed_wheat.jpg", category: "Seeds", tag: "Drought Tolerant" },

    // TOOLS
    { id: 19, name: "Knapsack Battery Sprayer (16L)", brand: "Kisan Kraft", price: 2200, originalPrice: 2500, image: "/images/tool_sprayer.jpg", category: "Tools", tag: "Rechargeable" },
    { id: 20, name: "Falcon Secateurs (Pruning Shears)", brand: "Falcon", price: 350, originalPrice: 450, image: "/images/tool_secateurs.jpg", category: "Tools", tag: "Sharp Steel" },
    { id: 21, name: "Heavy Duty Hand Sickle", brand: "Local Forge", price: 150, originalPrice: 200, image: "/images/tool_sickle.jpg", category: "Tools", tag: "Durable" },
    { id: 22, name: "Water Pump Motor (1 HP)", brand: "Crompton", price: 3800, originalPrice: 4500, image: "/images/tool_pump.jpg", category: "Tools", tag: "Energy Efficient" },
    { id: 23, name: "Agriculture Hoe (Phawda)", brand: "Tata Agrico", price: 400, originalPrice: 500, image: "/images/tool_hoe.jpg", category: "Tools", tag: "Forged Steel" },
    { id: 24, name: "Drip Irrigation Pipe Roll (400m)", brand: "Jain Irrigation", price: 3200, originalPrice: 3800, image: "/images/tool_pipe.jpg", category: "Tools", tag: "Water Saving" }
  ];

  const filteredProducts = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

  const handleAddToCart = (id: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id, quantity: 1 }];
    });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = products.find(p => p.id === item.id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  const processOrder = () => {
    if (!address.trim()) {
      alert("Please enter a valid delivery address.");
      return;
    }
    setOrderId(`ORD-${Math.floor(100000 + Math.random() * 900000)}`);
    setView('receipt');
  };

  const printReceipt = () => {
    window.print();
  };

  // --- VIEW: RECEIPT ---
  if (view === 'receipt') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col p-4 sm:p-8 items-center justify-center">
        <div id="printable-receipt" className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg max-w-md w-full border border-gray-100 relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500 rounded-t-2xl"></div>
          
          {/* Shop Branding */}
          <div className="flex flex-col items-center mb-6 mt-2 border-b border-gray-100 pb-4">
            <div className="bg-emerald-100 p-3 rounded-full mb-2">
              <Building2 size={32} className="text-emerald-600" />
            </div>
            <h1 className="text-xl font-black text-gray-800 tracking-tight">KrishiMitra Official Store</h1>
            <p className="text-xs text-gray-500">GSTIN: 22AAAAA0000A1Z5</p>
            <p className="text-xs text-gray-500">Helpline: 1800-120-4567</p>
          </div>

          <div className="flex items-center justify-center mb-4">
            <CheckCircle2 size={24} className="text-emerald-500 mr-2" />
            <h2 className="text-lg font-bold text-gray-800">Order Confirmed</h2>
          </div>
          
          <div className="border border-gray-100 rounded-lg p-4 mb-6 bg-gray-50/50 text-sm">
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Order ID:</span>
              <span className="font-bold text-gray-800">{orderId}</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Date & Time:</span>
              <span className="font-bold text-gray-800">{new Date().toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-gray-500">Payment Mode:</span>
              <span className="font-bold text-emerald-600">{paymentMethod === 'COD' ? 'Cash on Delivery' : paymentMethod}</span>
            </div>
            <div className="flex flex-col mt-2 pt-2 border-t border-gray-200">
              <span className="text-gray-500 mb-1">Deliver To:</span>
              <span className="font-medium text-gray-800 leading-tight">{address}</span>
            </div>
          </div>

          <h3 className="font-bold text-gray-800 mb-3 border-b pb-2">Items Billed</h3>
          <div className="space-y-3 mb-6">
            {cart.map((item, idx) => {
              const product = products.find(p => p.id === item.id);
              if (!product) return null;
              return (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-600 w-2/3 truncate">{item.quantity}x {product.name}</span>
                  <span className="font-bold text-gray-800">₹{product.price * item.quantity}</span>
                </div>
              );
            })}
          </div>

          <div className="bg-emerald-50 p-4 rounded-xl flex justify-between items-center mb-8 border border-emerald-100">
            <span className="font-bold text-emerald-900">Total Amount</span>
            <span className="text-2xl font-black text-emerald-700">₹{getCartTotal()}</span>
          </div>

          {/* Hide these buttons when printing */}
          <div className="flex space-x-3 print:hidden">
            <button onClick={printReceipt} className="flex-1 bg-white border-2 border-emerald-600 text-emerald-700 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-emerald-50 transition-colors">
              <Printer size={18} className="mr-2" /> Print Bill
            </button>
            <button onClick={() => { setCart([]); setView('store'); }} className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-emerald-700 transition-colors">
              Home <ChevronRight size={18} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: CHECKOUT ---
  if (view === 'checkout') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
        <header className="bg-emerald-600 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
          <button onClick={() => setView('cart')} className="p-2 hover:bg-emerald-700 rounded-full transition-colors mr-3">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-semibold text-lg">Secure Checkout</h1>
        </header>

        <div className="container mx-auto px-4 py-6 max-w-2xl flex-1">
          {/* Address Section */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center mb-4">
              <MapPin size={20} className="text-emerald-600 mr-2" />
              <h2 className="text-lg font-bold text-gray-800">Delivery Address</h2>
            </div>
            <textarea 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your full farm/home address, village, district, and pincode..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 focus:ring-2 focus:ring-emerald-500 outline-none resize-none h-24"
            />
          </div>

          {/* Payment Section */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center mb-4">
              <Banknote size={20} className="text-emerald-600 mr-2" />
              <h2 className="text-lg font-bold text-gray-800">Payment Method</h2>
            </div>
            
            <div className="space-y-3">
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'COD' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-emerald-300'}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="w-5 h-5 text-emerald-600" />
                <div className="ml-3">
                  <span className="block font-bold text-gray-800">Cash on Delivery (COD)</span>
                  <span className="text-xs text-gray-500">Pay when your items arrive</span>
                </div>
              </label>
              
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'UPI' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-emerald-300'}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} className="w-5 h-5 text-emerald-600" />
                <div className="ml-3">
                  <span className="block font-bold text-gray-800">UPI (Google Pay, PhonePe)</span>
                  <span className="text-xs text-gray-500">Instant digital payment</span>
                </div>
              </label>

              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'Card' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-emerald-300'}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} className="w-5 h-5 text-emerald-600" />
                <div className="ml-3">
                  <span className="block font-bold text-gray-800">Credit / Debit Card</span>
                  <span className="text-xs text-gray-500">Kisan Credit Card accepted</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
          <div className="container mx-auto max-w-2xl">
            <button onClick={processOrder} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-bold flex justify-between items-center shadow-md transition-colors">
              <span>Pay & Confirm Order</span>
              <span className="text-xl">₹{getCartTotal()}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: CART ---
  if (view === 'cart') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
        <header className="bg-emerald-600 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
          <button onClick={() => setView('store')} className="p-2 hover:bg-emerald-700 rounded-full transition-colors mr-3">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-semibold text-lg">Your Cart</h1>
        </header>

        <div className="container mx-auto px-4 py-6 max-w-2xl flex-1">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <ShoppingCart size={64} className="mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, idx) => {
                const product = products.find(p => p.id === item.id);
                if (!product) return null;
                return (
                  <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg mr-4" />
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-gray-800 line-clamp-1">{product.name}</h3>
                      <p className="text-emerald-600 font-bold">₹{product.price}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                );
              })}

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mt-6">
                <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Bill Summary</h3>
                <div className="flex justify-between text-sm mb-2 text-gray-600">
                  <span>Item Total</span>
                  <span>₹{getCartTotal()}</span>
                </div>
                <div className="flex justify-between text-sm mb-2 text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="text-emerald-600 font-medium">FREE</span>
                </div>
                <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-dashed">
                  <span>Grand Total</span>
                  <span className="text-emerald-600">₹{getCartTotal()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
            <div className="container mx-auto max-w-2xl">
              <button onClick={() => setView('checkout')} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-bold flex justify-between items-center shadow-md transition-colors">
                <span>Proceed to Checkout</span>
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- VIEW: STORE DEFAULT ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-4 py-2 rounded-full shadow-lg flex items-center animate-fade-in-up">
          <CheckCircle2 size={16} className="text-emerald-400 mr-2" />
          <span className="text-sm font-medium">Added to Cart!</span>
        </div>
      )}

      <header className="bg-emerald-600 text-white p-4 flex items-center shadow-md sticky top-0 z-40">
        <button onClick={() => navigate('/home')} className="p-2 hover:bg-emerald-700 rounded-full transition-colors mr-3">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <h1 className="font-semibold text-lg">KrishiMitra Store</h1>
        </div>
        <button onClick={() => setView('cart')} className="relative p-2 hover:bg-emerald-700 rounded-full transition-colors">
          <ShoppingCart size={24} />
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-emerald-600">
              {cart.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      <div className="bg-emerald-600 px-4 pb-6 pt-2 shadow-sm rounded-b-3xl">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 py-3 rounded-xl border-none shadow-inner bg-white/95 focus:bg-white focus:ring-2 focus:ring-emerald-300 outline-none text-gray-800 placeholder-gray-400"
            placeholder="Search fertilizers, seeds, tools..."
          />
        </div>
      </div>

      <div className="container mx-auto px-4 mt-6 max-w-2xl">
        {/* Category Filters */}
        <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-hide">
          {['All', 'Fertilizers', 'Seeds', 'Pesticides', 'Tools'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${activeCategory === cat ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 mt-2">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col relative group hover:shadow-md transition-shadow">
              <div className="absolute top-2 left-2 z-10">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded-full border border-emerald-200 shadow-sm">
                  {product.tag}
                </span>
              </div>
              <div className="h-32 bg-gray-100 relative overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-3 flex flex-col flex-1">
                <p className="text-[10px] text-gray-400 mb-1 uppercase tracking-wider">{product.brand}</p>
                <h3 className="text-sm font-bold text-gray-800 leading-tight mb-2 line-clamp-2">{product.name}</h3>
                <div className="mt-auto">
                  <div className="flex items-end space-x-1 mb-3">
                    <span className="text-lg font-black text-emerald-600">₹{product.price}</span>
                    <span className="text-xs text-gray-400 line-through mb-1">₹{product.originalPrice}</span>
                  </div>
                  <button onClick={() => handleAddToCart(product.id)} className="w-full flex items-center justify-center py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600 rounded-lg text-sm font-bold transition-colors">
                    <Plus size={16} className="mr-1" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating View Cart Button */}
      {cart.length > 0 && view === 'store' && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40 animate-fade-in-up">
          <div className="container mx-auto max-w-2xl flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500 font-medium">Total ({cart.reduce((a,b)=>a+b.quantity,0)} items)</p>
              <p className="text-lg font-bold text-gray-900">₹{getCartTotal()}</p>
            </div>
            <button onClick={() => setView('cart')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center shadow-md transition-colors">
              <Package size={18} className="mr-2" /> View Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Store;
