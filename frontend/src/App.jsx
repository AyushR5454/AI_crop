// src/App.jsx
import React, { useState } from 'react';
import { Tractor, TrendingUp, Store } from 'lucide-react';
import PriceChart from './components/PriceChart';
import Marketplace from './components/Marketplace';
import { aiInsight } from './data/mockData';

function App() {
  // This state controls which screen we are looking at
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Top Navigation Bar */}
      <nav className="bg-green-700 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Tractor size={28} />
            <h1 className="text-xl font-bold tracking-wide">AgriTrade AI</h1>
          </div>
          
          {/* Navigation Buttons */}
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentView('dashboard')}
              className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${currentView === 'dashboard' ? 'bg-green-800' : 'hover:bg-green-600'}`}
            >
              <TrendingUp size={18} /> Insights
            </button>
            <button 
              onClick={() => setCurrentView('marketplace')}
              className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${currentView === 'marketplace' ? 'bg-green-800' : 'hover:bg-green-600'}`}
            >
              <Store size={18} /> Marketplace
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto p-6 mt-4">
        
        {/* Render Dashboard View */}
        {currentView === 'dashboard' && (
          <div className="fade-in">
            <header className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Market Intelligence: {aiInsight.crop}</h2>
              <p className="text-gray-500">Real-time market tracking and optimization</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PriceChart />
              </div>

              {/* AI Insight Card */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="text-emerald-600" size={24} />
                  <h3 className="text-lg font-semibold text-gray-800">AI Recommendation</h3>
                </div>
                
                <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100 flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-emerald-800 uppercase tracking-wider">Action</span>
                    <span className="px-3 py-1 bg-emerald-600 text-white text-sm font-bold rounded-full">
                      {aiInsight.recommendation}
                    </span>
                  </div>
                  <p className="text-gray-700 mt-4 leading-relaxed">
                    {aiInsight.reasoning}
                  </p>
                </div>

                <button 
                  onClick={() => setCurrentView('marketplace')}
                  className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-sm"
                >
                  View Buyers in {aiInsight.targetMarket}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Render Marketplace View */}
        {currentView === 'marketplace' && (
          <div className="fade-in">
             <header className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Direct Trade Execution</h2>
              <p className="text-gray-500">Bypass intermediaries and sell directly to verified buyers.</p>
            </header>
            <Marketplace />
          </div>
        )}

      </main>
    </div>
  );
}

export default App;