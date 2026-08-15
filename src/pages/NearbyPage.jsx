import { useState } from 'react';
import { Search, MapPin, Navigation, Layers } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { PROPERTIES } from '../data/mockData';

const MAP_MARKERS = [
  { id: 1, label: 'PG', top: '25%', left: '35%', color: 'bg-primary-600' },
  { id: 2, label: 'Hostel', top: '40%', left: '55%', color: 'bg-purple-600' },
  { id: 3, label: 'Mess', top: '55%', left: '30%', color: 'bg-amber-600' },
  { id: 4, label: 'Tiffin', top: '35%', left: '65%', color: 'bg-green-600' },
  { id: 5, label: 'Pharmacy', top: '60%', left: '50%', color: 'bg-red-600' },
  { id: 6, label: 'Hospital', top: '20%', left: '70%', color: 'bg-blue-600' },
  { id: 7, label: 'PG', top: '70%', left: '40%', color: 'bg-primary-600' },
  { id: 8, label: 'Flat', top: '45%', left: '20%', color: 'bg-teal-600' },
];

export default function NearbyPage() {
  const [selectedMarker, setSelectedMarker] = useState(null);

  return (
    <div className="animate-fade-in">
      <div className="relative flex flex-col lg:flex-row" style={{ height: 'calc(100vh - 4rem)' }}>
        {/* Map Area */}
        <div className="flex-1 relative bg-neutral-200 overflow-hidden" id="map-view">
          {/* Placeholder Map Background */}
          <div className="absolute inset-0">
            {/* Grid lines to simulate map */}
            <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Roads */}
              <line x1="0" y1="130" x2="100%" y2="130" stroke="#d4d4d4" strokeWidth="8"/>
              <line x1="0" y1="300" x2="100%" y2="300" stroke="#d4d4d4" strokeWidth="6"/>
              <line x1="200" y1="0" x2="200" y2="100%" stroke="#d4d4d4" strokeWidth="8"/>
              <line x1="500" y1="0" x2="500" y2="100%" stroke="#d4d4d4" strokeWidth="6"/>
              <line x1="0" y1="450" x2="100%" y2="450" stroke="#d4d4d4" strokeWidth="4"/>
              <line x1="350" y1="0" x2="350" y2="100%" stroke="#d4d4d4" strokeWidth="4"/>
            </svg>
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-100/50 to-neutral-200/50" />
          </div>

          {/* Map Markers */}
          {MAP_MARKERS.map((marker) => (
            <button
              key={marker.id}
              onClick={() => setSelectedMarker(marker.id === selectedMarker ? null : marker.id)}
              className={`absolute z-10 transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                selectedMarker === marker.id ? 'scale-125 z-20' : 'hover:scale-110'
              }`}
              style={{ top: marker.top, left: marker.left }}
              aria-label={marker.label}
            >
              <div className={`${marker.color} text-white px-2.5 py-1.5 rounded-full text-xs font-semibold shadow-lg whitespace-nowrap flex items-center gap-1`}>
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                {marker.label}
              </div>
              <div className={`w-3 h-3 ${marker.color} rounded-full mx-auto -mt-1 opacity-50`} />
            </button>
          ))}

          {/* Map Controls */}
          <div className="absolute top-4 left-4 right-4 flex gap-2 z-20">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search this area..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-white/95 backdrop-blur-sm border border-neutral-200 shadow-md outline-none"
              />
            </div>
            <button className="px-3 py-2.5 bg-white/95 backdrop-blur-sm rounded-xl border border-neutral-200 shadow-md text-neutral-600 text-sm font-medium cursor-pointer flex items-center gap-1.5">
              <Layers size={14} />
              <span className="hidden sm:inline">Layers</span>
            </button>
          </div>

          {/* Bottom controls */}
          <div className="absolute bottom-4 left-4 flex gap-2 z-20">
            <button className="px-4 py-2.5 bg-white/95 backdrop-blur-sm rounded-xl border border-neutral-200 shadow-md text-neutral-700 text-sm font-medium cursor-pointer flex items-center gap-2 hover:bg-white transition">
              <Navigation size={14} className="text-primary-600" />
              Use my location
            </button>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl border border-neutral-200 shadow-md p-3 z-20 hidden sm:block">
            <p className="text-xs font-semibold text-neutral-600 m-0 mb-2">Legend</p>
            <div className="space-y-1.5">
              {[
                { color: 'bg-primary-600', label: 'PG / Hostel' },
                { color: 'bg-teal-600', label: 'Flat / Room' },
                { color: 'bg-amber-600', label: 'Mess / Tiffin' },
                { color: 'bg-red-600', label: 'Medical' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 ${item.color} rounded-full`} />
                  <span className="text-xs text-neutral-600">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notice */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20">
            <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-xs font-medium shadow-md">
              📍 This is a visual placeholder map — No real map API
            </div>
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-neutral-200 overflow-auto p-4 space-y-4" id="map-sidebar">
          <h3 className="text-base font-semibold text-neutral-900 m-0">Nearby listings</h3>
          {PROPERTIES.slice(0, 4).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
}
