import { useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X, ChevronDown } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { PropertyCardSkeleton } from '../components/Skeletons';
import { BottomSheet } from '../components/Modal';
import { PROPERTIES } from '../data/mockData';

const FILTER_CONFIG = {
  propertyType: { label: 'Property Type', options: ['PG', 'Flat', 'Room', 'Hostel'] },
  gender: { label: 'Gender', options: ['Any', 'Boys', 'Girls', 'Unisex'] },
  roomType: { label: 'Room Type', options: ['Single', 'Double Sharing', 'Triple Sharing'] },
  furnishing: { label: 'Furnishing', options: ['Fully Furnished', 'Semi Furnished', 'Unfurnished'] },
};

const AMENITY_FILTERS = ['Wi-Fi', 'AC', 'Food', 'Parking', 'Laundry', 'Attached Bathroom', 'Power Backup', 'CCTV'];
const SORT_OPTIONS = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Nearest'];

export default function FindStayPage() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState('Recommended');
  const [showSkeleton, setShowSkeleton] = useState(false);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-2">Find your next stay</h1>
          <p className="text-neutral-500 text-sm m-0">
            {PROPERTIES.length} properties available in Indore
          </p>

          {/* Search + Mobile filter/sort */}
          <div className="mt-4 flex gap-2">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search by location, property name..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-neutral-100 border-0 outline-none text-neutral-800 placeholder:text-neutral-400 focus:ring-2 focus:ring-primary-200 transition"
                id="find-stay-search"
              />
            </div>
            {/* Mobile filter/sort */}
            <button onClick={() => setFilterOpen(true)} className="md:hidden px-3 py-2.5 bg-neutral-100 rounded-xl text-neutral-600 border-0 cursor-pointer flex items-center gap-1.5 text-sm font-medium hover:bg-neutral-200 transition">
              <SlidersHorizontal size={16} />
              Filter
            </button>
            <div className="relative">
              <button onClick={() => setSortOpen(!sortOpen)} className="px-3 py-2.5 bg-neutral-100 rounded-xl text-neutral-600 border-0 cursor-pointer flex items-center gap-1.5 text-sm font-medium hover:bg-neutral-200 transition">
                <ArrowUpDown size={16} />
                <span className="hidden sm:inline">Sort</span>
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-modal border border-neutral-200 py-2 w-48 z-30 animate-fade-in">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option}
                      onClick={() => { setSelectedSort(option); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm border-0 bg-transparent cursor-pointer transition-colors ${selectedSort === option ? 'text-primary-700 bg-primary-50 font-medium' : 'text-neutral-600 hover:bg-neutral-50'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* ===== DESKTOP SIDEBAR FILTERS ===== */}
          <aside className="hidden md:block w-64 shrink-0" id="desktop-filters">
            <div className="sticky top-20 bg-white rounded-2xl border border-neutral-200 p-5 space-y-6 max-h-[calc(100vh-6rem)] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-neutral-900 m-0">Filters</h3>
                <button className="text-xs text-primary-600 font-medium border-0 bg-transparent cursor-pointer hover:text-primary-700">Reset all</button>
              </div>

              {/* Rent Range */}
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-2 block">Monthly Rent</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="₹ Min" className="w-full px-3 py-2 text-sm rounded-lg bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200" />
                  <input type="text" placeholder="₹ Max" className="w-full px-3 py-2 text-sm rounded-lg bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200" />
                </div>
              </div>

              {/* Filter Groups */}
              {Object.entries(FILTER_CONFIG).map(([key, config]) => (
                <div key={key}>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">{config.label}</label>
                  <div className="space-y-1.5">
                    {config.options.map((opt) => (
                      <label key={opt} className="flex items-center gap-2 text-sm text-neutral-600 cursor-pointer hover:text-neutral-900 py-0.5">
                        <input type="checkbox" className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500 accent-primary-600 w-4 h-4" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {/* Amenities */}
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-2 block">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {AMENITY_FILTERS.map((a) => (
                    <button key={a} className="px-3 py-1.5 rounded-lg text-xs bg-neutral-100 text-neutral-600 border-0 cursor-pointer hover:bg-primary-50 hover:text-primary-700 transition">
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-2">
                {['Food Included', 'Verified Only'].map((toggle) => (
                  <label key={toggle} className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-neutral-700">{toggle}</span>
                    <div className="relative">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-9 h-5 bg-neutral-200 rounded-full peer-checked:bg-primary-600 transition-colors" />
                      <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
                    </div>
                  </label>
                ))}
              </div>

              <button className="w-full py-2.5 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition border-0 cursor-pointer">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* ===== RESULTS GRID ===== */}
          <div className="flex-1" id="property-results">
            {/* Active filters */}
            <div className="flex items-center gap-2 mb-4 overflow-x-auto no-scrollbar">
              <span className="text-sm text-neutral-500 shrink-0">Showing {PROPERTIES.length} results</span>
              <span className="text-neutral-300">|</span>
              <span className="text-xs text-neutral-400 shrink-0">Sort: {selectedSort}</span>
            </div>

            {/* Skeleton toggle for demo */}
            <div className="mb-4">
              <button
                onClick={() => setShowSkeleton(!showSkeleton)}
                className="text-xs px-3 py-1.5 bg-neutral-100 rounded-lg text-neutral-500 border-0 cursor-pointer hover:bg-neutral-200 transition"
              >
                {showSkeleton ? 'Show Results' : 'Preview Loading State'}
              </button>
            </div>

            {showSkeleton ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {PROPERTIES.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===== MOBILE FILTER BOTTOM SHEET ===== */}
      <BottomSheet isOpen={filterOpen} onClose={() => setFilterOpen(false)} title="Filters">
        <div className="space-y-6">
          {/* Rent Range */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-2 block">Monthly Rent</label>
            <div className="flex gap-2">
              <input type="text" placeholder="₹ Min" className="w-full px-3 py-2.5 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none" />
              <input type="text" placeholder="₹ Max" className="w-full px-3 py-2.5 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none" />
            </div>
          </div>

          {Object.entries(FILTER_CONFIG).map(([key, config]) => (
            <div key={key}>
              <label className="text-sm font-medium text-neutral-700 mb-2 block">{config.label}</label>
              <div className="flex flex-wrap gap-2">
                {config.options.map((opt) => (
                  <button key={opt} className="px-3 py-2 rounded-xl text-sm bg-neutral-100 text-neutral-600 border-0 cursor-pointer hover:bg-primary-50 hover:text-primary-700 transition">
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Amenities */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-2 block">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {AMENITY_FILTERS.map((a) => (
                <button key={a} className="px-3 py-2 rounded-xl text-sm bg-neutral-100 text-neutral-600 border-0 cursor-pointer hover:bg-primary-50 hover:text-primary-700 transition">
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button onClick={() => setFilterOpen(false)} className="flex-1 py-3 bg-neutral-100 text-neutral-700 rounded-xl text-sm font-medium border-0 cursor-pointer hover:bg-neutral-200 transition">
              Reset
            </button>
            <button onClick={() => setFilterOpen(false)} className="flex-1 py-3 bg-primary-600 text-white rounded-xl text-sm font-medium border-0 cursor-pointer hover:bg-primary-700 transition">
              Apply Filters
            </button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
