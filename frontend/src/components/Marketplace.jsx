// src/components/Marketplace.jsx
import React from 'react';
import { activeBuyers } from '../data/mockData';
import { Star, MapPin, Package, ArrowRight } from 'lucide-react';

const Marketplace = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Live Buyer Bids for Wheat</h3>
        <span className="bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
          {activeBuyers.length} Active Offers
        </span>
      </div>

      <div className="grid gap-4">
        {activeBuyers.map((buyer) => (
          <div key={buyer.id} className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-green-500 transition-colors bg-gray-50 hover:bg-white">
            
            {/* Buyer Info */}
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                {buyer.name}
                <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded uppercase tracking-wider">{buyer.type}</span>
              </h4>
              <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                <span className="flex items-center gap-1"><MapPin size={14} /> {buyer.distance}</span>
                <span className="flex items-center gap-1"><Star size={14} className="text-yellow-500" /> {buyer.rating}/5.0</span>
                <span className="flex items-center gap-1"><Package size={14} /> Needs {buyer.volumeRequired}</span>
              </div>
            </div>

            {/* Price and Action */}
            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
              <div className="text-right">
                <p className="text-sm text-gray-500 uppercase tracking-wide">Current Bid</p>
                <p className="text-2xl font-bold text-green-600">₹{buyer.bidPrice}</p>
                <p className="text-xs text-gray-400">per Quintal</p>
              </div>
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors">
                Sell <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;