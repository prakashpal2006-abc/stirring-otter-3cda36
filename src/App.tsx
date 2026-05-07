import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home';
import Scan from './components/Scan';
import Seed from './components/Seed';
import Bima from './components/Bima';
import Carbon from './components/Carbon';
import Chatbot from './components/Chatbot';
import Weather from './components/Weather';
import Profile from './components/Profile';
import Schemes from './components/Schemes';
import Store from './components/Store';
import Rentals from './components/Rentals';
import Mandi from './components/Mandi';

function App() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return unsubscribe;
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/scan" element={<Scan />} />
      <Route path="/seed" element={<Seed />} />
      <Route path="/bima" element={<Bima />} />
      <Route path="/carbon" element={<Carbon />} />
      <Route path="/chatbot" element={<Chatbot />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/schemes" element={<Schemes />} />
      <Route path="/store" element={<Store />} />
      <Route path="/rentals" element={<Rentals />} />
      <Route path="/mandi" element={<Mandi />} />
      <Route path="/" element={<Navigate to="/home" />} />
    </Routes>
  );
}

export default App;
