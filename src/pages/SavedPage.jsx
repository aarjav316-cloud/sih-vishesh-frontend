import { useState } from 'react';
import { Heart } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { EmptyState } from '../components/States';
import { PROPERTIES, FOOD_PROVIDERS } from '../data/mockData';

const TABS = ['Properties', 'Food', 'Services', 'Brokers'];

export default function SavedPage() {
  const [activeTab, setActiveTab] = useState('Properties');
  const [showEmpty, setShowEmpty] = useState(false);

  return (
    <div className="animate-fade-in">
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">Saved</h1>
          <p className="text-neutral-500 text-sm m-0">Your saved properties, food providers, and services</p>

          <div className="flex gap-2 mt-5">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium border-0 cursor-pointer transition-all ${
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Toggle empty state for demo */}
        <div className="mb-4">
          <button
            onClick={() => setShowEmpty(!showEmpty)}
            className="text-xs px-3 py-1.5 bg-neutral-100 rounded-lg text-neutral-500 border-0 cursor-pointer hover:bg-neutral-200 transition"
          >
            {showEmpty ? 'Show Saved Items' : 'Preview Empty State'}
          </button>
        </div>

        {showEmpty ? (
          <EmptyState
            icon={Heart}
            title="Nothing saved yet"
            description="Save places and services you like and find them here later."
            ctaLabel="Explore listings"
            ctaPath="/find-stay"
          />
        ) : activeTab === 'Properties' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {PROPERTIES.slice(0, 3).map((property) => (
              <div key={property.id} className="relative">
                <PropertyCard property={property} />
                <p className="text-xs text-neutral-400 mt-1 ml-1 m-0">Saved 2 days ago</p>
              </div>
            ))}
          </div>
        ) : activeTab === 'Food' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOOD_PROVIDERS.slice(0, 2).map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-neutral-200 shadow-card p-4">
                <div className="flex gap-3">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-900 m-0">{p.name}</h4>
                    <p className="text-xs text-neutral-500 m-0">{p.type} · ₹{p.pricePerMeal}/meal</p>
                    <p className="text-xs text-neutral-400 m-0 mt-1">Saved 3 days ago</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Heart}
            title={`No saved ${activeTab.toLowerCase()}`}
            description={`Start exploring and save ${activeTab.toLowerCase()} you like.`}
            ctaLabel="Browse"
            ctaPath="/services"
          />
        )}
      </div>
    </div>
  );
}
