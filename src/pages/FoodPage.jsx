import { useState } from 'react';
import FoodCard from '../components/FoodCard';
import { FoodCardSkeleton } from '../components/Skeletons';
import { FOOD_PROVIDERS } from '../data/mockData';

const FOOD_TABS = ['All', 'Tiffin', 'Mess', 'Home Food', 'Vegetarian', 'Non-Veg', 'Monthly Plans'];

export default function FoodPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All'
    ? FOOD_PROVIDERS
    : activeTab === 'Vegetarian'
      ? FOOD_PROVIDERS.filter(p => p.veg)
      : activeTab === 'Non-Veg'
        ? FOOD_PROVIDERS.filter(p => !p.veg)
        : FOOD_PROVIDERS.filter(p => p.type === activeTab || activeTab === 'Monthly Plans' || activeTab === 'Home Food');

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">Food & Tiffin</h1>
          <p className="text-neutral-500 text-sm m-0">Home-cooked meals, mess, and tiffin services near you</p>

          {/* Tabs */}
          <div className="flex overflow-x-auto gap-2 mt-5 no-scrollbar pb-1">
            {FOOD_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border-0 cursor-pointer transition-all ${
                  activeTab === tab
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-neutral-500">{filtered.length} providers found</span>
          <select className="px-3 py-1.5 text-sm rounded-lg bg-neutral-100 border-0 outline-none text-neutral-600 cursor-pointer">
            <option>Sort: Recommended</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
          </select>
        </div>

        {/* Meal of Day promo */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-3xl">🍛</div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-neutral-900 m-0 mb-0.5">Today's Special — Paneer Butter Masala Thali</h3>
            <p className="text-sm text-neutral-600 m-0">Available at 3 providers near you · Starting ₹70/meal</p>
          </div>
          <button className="px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 transition border-0 cursor-pointer whitespace-nowrap">
            View Offers
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((provider) => (
            <FoodCard key={provider.id} provider={provider} />
          ))}
        </div>
      </div>
    </div>
  );
}
