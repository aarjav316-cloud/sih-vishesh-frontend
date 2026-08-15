import { useState } from 'react';
import { Search as SearchIcon, X, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { PROPERTIES, SEARCH_SUGGESTIONS, RECENT_SEARCHES } from '../data/mockData';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(true);

  const showResults = query.length > 0 && !focused;

  return (
    <div className="animate-fade-in min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search Input */}
        <div className="relative mb-6">
          <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search for PG, flat, mess, tiffin, pharmacy..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 200)}
            className="w-full pl-12 pr-12 py-4 text-base rounded-2xl bg-white border border-neutral-200 shadow-card outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition text-neutral-800 placeholder:text-neutral-400"
            id="global-search"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-400 hover:text-neutral-600 border-0 bg-transparent cursor-pointer"
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Suggestions / Results Panel */}
        {focused && !showResults && (
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-card overflow-hidden">
            {/* Recent Searches */}
            <div className="p-4 border-b border-neutral-100">
              <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wide m-0 mb-3">Recent Searches</h3>
              <div className="space-y-1">
                {RECENT_SEARCHES.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setQuery(s); setFocused(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-neutral-600 hover:bg-neutral-50 border-0 bg-transparent cursor-pointer text-left transition"
                  >
                    <Clock size={14} className="text-neutral-400 shrink-0" />
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Suggestions */}
            <div className="p-4">
              <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wide m-0 mb-3">Popular Searches</h3>
              <div className="flex flex-wrap gap-2">
                {SEARCH_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setQuery(s); setFocused(false); }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-100 text-sm text-neutral-600 hover:bg-primary-50 hover:text-primary-700 border-0 cursor-pointer transition"
                  >
                    <TrendingUp size={12} className="text-neutral-400" />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results Preview */}
        {showResults && (
          <div>
            {/* Category Results */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-card p-4 mb-6">
              <h3 className="text-sm font-semibold text-neutral-900 m-0 mb-3">Results for "{query}"</h3>
              <div className="space-y-2">
                {[
                  { cat: 'Properties', count: 12, icon: '🏠' },
                  { cat: 'Food Providers', count: 5, icon: '🍽️' },
                  { cat: 'Services', count: 8, icon: '🛠️' },
                ].map((r) => (
                  <div key={r.cat} className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-neutral-50 transition cursor-pointer">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{r.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-neutral-800 m-0">{r.cat}</p>
                        <p className="text-xs text-neutral-400 m-0">{r.count} results</p>
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-neutral-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Property Results */}
            <h3 className="text-base font-semibold text-neutral-900 m-0 mb-4">Top property matches</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {PROPERTIES.slice(0, 4).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
