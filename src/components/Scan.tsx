import React, { useState, useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ArrowLeft, Upload, ScanLine, AlertCircle, CheckCircle2, Loader2, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GOOGLE_API_KEY } from '../config';

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const Scan = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError('');
    setResult('');
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const fileToGenerativePart = async (file: File) => {
    return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(',')[1];
        resolve({
          inlineData: {
            data: base64Data,
            mimeType: file.type
          }
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const analyzeImage = async () => {
    if (!image) return;
    
    setIsScanning(true);
    setError('');
    setResult('');
    
    try {
      const prompt = `You are an expert plant pathologist. Analyze this plant/crop image. 
      Identify the plant, detect any diseases or pests visible, and provide:
      1. Disease/Issue Name
      2. Symptoms observed
      3. Recommended treatment or action plan.
      Format the response clearly using markdown bullet points.`;
      
      const imagePart = await fileToGenerativePart(image);
      const aiResult = await model.generateContent([prompt, imagePart]);
      const response = await aiResult.response;
      setResult(response.text());
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to analyze the image. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-emerald-600 text-white p-4 flex items-center shadow-md">
        <button 
          onClick={() => navigate('/home')} 
          className="p-2 hover:bg-emerald-700 rounded-full transition-colors mr-3"
        >
          <ArrowLeft size={24} />
        </button>
        <ScanLine size={24} className="mr-2" />
        <h1 className="font-semibold text-lg">Crop Scanner</h1>
      </header>

      <div className="flex-1 container mx-auto px-4 py-6 max-w-2xl flex flex-col">
        {/* Upload Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Identify Crop Diseases</h2>
          <p className="text-gray-500 text-sm mb-6">Upload a clear photo of the affected plant leaf or stem for AI analysis.</p>
          
          {preview ? (
            <div className="relative mb-6 inline-block w-full">
              <img 
                src={preview} 
                alt="Plant preview" 
                className="max-h-64 w-full object-contain rounded-lg border-2 border-dashed border-emerald-300 bg-gray-50" 
              />
              <button 
                onClick={() => { setImage(null); setPreview(null); setResult(''); }}
                className="absolute top-2 right-2 bg-gray-900/60 text-white px-3 py-1 text-sm rounded-full hover:bg-red-500 transition-colors backdrop-blur-sm"
              >
                Clear
              </button>
            </div>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-emerald-300 rounded-xl bg-emerald-50 py-12 px-6 cursor-pointer hover:bg-emerald-100 transition-colors mb-6 flex flex-col items-center"
            >
              <Camera size={48} className="text-emerald-500 mb-4" />
              <p className="font-medium text-emerald-800">Tap to take a photo or choose from gallery</p>
              <p className="text-xs text-emerald-600 mt-2">Supports JPG, PNG</p>
            </div>
          )}

          <input 
            type="file" 
            accept="image/*" 
            capture="environment" 
            ref={fileInputRef}
            onChange={handleImageUpload} 
            className="hidden" 
          />

          <button 
            onClick={analyzeImage}
            disabled={!image || isScanning}
            className={`w-full py-3 px-4 rounded-xl flex items-center justify-center font-bold text-white transition-all shadow-sm
              ${(!image || isScanning) ? 'bg-gray-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 hover:shadow-md'}`}
          >
            {isScanning ? (
              <>
                <Loader2 size={20} className="animate-spin mr-2" />
                Analyzing Image...
              </>
            ) : (
              <>
                <ScanLine size={20} className="mr-2" />
                Scan & Diagnose
              </>
            )}
          </button>
        </div>

        {/* Results Area */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6 flex items-start">
            <AlertCircle size={20} className="text-red-500 mr-3 mt-0.5 shrink-0" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {result && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up">
            <div className="flex items-center mb-4 border-b pb-3">
              <CheckCircle2 size={24} className="text-emerald-500 mr-2" />
              <h3 className="text-lg font-bold text-gray-800">Analysis Result</h3>
            </div>
            <div className="prose prose-sm prose-emerald max-w-none text-gray-700">
              {/* Simple markdown rendering */}
              {result.split('\n').map((line, i) => {
                if (line.startsWith('##')) return <h3 key={i} className="text-lg font-bold mt-4 mb-2 text-gray-800">{line.replace(/##\s*/, '')}</h3>;
                if (line.startsWith('#')) return <h2 key={i} className="text-xl font-bold mt-4 mb-2 text-emerald-700">{line.replace(/#\s*/, '')}</h2>;
                if (line.startsWith('* ') || line.startsWith('- ')) return <li key={i} className="ml-4 mb-1">{line.replace(/^[*|-]\s*/, '')}</li>;
                if (line.trim() === '') return <br key={i} />;
                return <p key={i} className="mb-2">{line.replace(/\*\*/g, '')}</p>; // Basic bold stripping for cleaner UI if full markdown parser isn't available
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scan;