import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Star, BadgeCheck, ChevronRight, Utensils, Shield, Home as HomeIcon, Building, Bed, Hotel } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import FoodCard from '../components/FoodCard';
import { CATEGORIES, PROPERTIES, FOOD_PROVIDERS } from '../data/mockData';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const suggestions = ['PG near me', '1 BHK flat', 'Hostel', 'Tiffin service', 'Mess near college'];

  return (
    <div className="animate-fade-in">
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800" id="hero">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 sm:py-16 lg:py-24">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-primary-200">Live in Indore & Bhopal</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] font-bold text-white leading-tight tracking-tight mb-4">
                Find a place.{' '}
                <span className="text-primary-300">Find your food.</span>{' '}
                Find your people.
              </h1>
              <p className="text-base sm:text-lg text-primary-200/80 mb-8 max-w-lg leading-relaxed">
                Everything a bachelor needs to live comfortably in a new city. PGs, flats, mess, tiffin, local services — all in one place.
              </p>

              {/* Search Bar */}
              <div className="bg-white rounded-2xl p-2 shadow-xl max-w-xl">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="What are you looking for?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-neutral-50 border-0 outline-none text-neutral-800 placeholder:text-neutral-400 focus:bg-neutral-100 transition-colors"
                      id="hero-search-input"
                    />
                  </div>
                  <div className="flex gap-2">
                    <div className="relative flex-1 sm:flex-none">
                      <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <select className="w-full sm:w-36 pl-9 pr-4 py-3 text-sm rounded-xl bg-neutral-50 border-0 outline-none text-neutral-700 appearance-none cursor-pointer">
                        <option>Indore</option>
                        <option>Bhopal</option>
                      </select>
                    </div>
                    <Link to="/search" className="px-6 py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-colors no-underline whitespace-nowrap flex items-center gap-1.5">
                      <Search size={16} />
                      <span className="hidden sm:inline">Search</span>
                    </Link>
                  </div>
                </div>

                {/* Suggestion chips */}
                <div className="flex flex-wrap gap-2 mt-3 px-1 pb-1">
                  {suggestions.map((s) => (
                    <span key={s} className="px-3 py-1 bg-neutral-100 rounded-full text-xs text-neutral-500 cursor-pointer hover:bg-primary-50 hover:text-primary-600 transition-colors">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6 sm:gap-8 mt-8">
                {[
                  { value: '1200+', label: 'Verified Listings' },
                  { value: '500+', label: 'Food Providers' },
                  { value: '50K+', label: 'Happy Users' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl sm:text-2xl font-bold text-white m-0">{stat.value}</p>
                    <p className="text-xs text-primary-300/70 m-0">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Floating cards */}
            <div className="hidden lg:block relative">
              <div className="relative w-full aspect-square max-w-md ml-auto">
                {/* Main image */}
                <div className="absolute inset-4 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=600&fit=crop"
                    alt="Modern living space"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                {/* Floating rating card */}
                <div className="absolute -left-4 top-10 bg-white rounded-xl shadow-lg p-3 animate-fade-in z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center">
                      <Star size={16} className="text-amber-500 fill-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900 m-0">4.8 Rating</p>
                      <p className="text-xs text-neutral-400 m-0">12K+ Reviews</p>
                    </div>
                  </div>
                </div>

                {/* Floating verified card */}
                <div className="absolute -right-2 bottom-20 bg-white rounded-xl shadow-lg p-3 animate-fade-in z-10" style={{ animationDelay: '0.2s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <BadgeCheck size={16} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900 m-0">100% Verified</p>
                      <p className="text-xs text-neutral-400 m-0">All listings checked</p>
                    </div>
                  </div>
                </div>

                {/* Floating price card */}
                <div className="absolute left-0 bottom-4 bg-white rounded-xl shadow-lg p-3 animate-fade-in z-10" style={{ animationDelay: '0.4s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-primary-100 rounded-lg flex items-center justify-center">
                      <HomeIcon size={16} className="text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900 m-0">From ₹4,800</p>
                      <p className="text-xs text-neutral-400 m-0">Monthly rent</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CATEGORIES ========== */}
      <section className="py-12 sm:py-16 bg-white" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">What are you looking for?</h2>
              <p className="text-neutral-500 text-sm m-0">Browse by category</p>
            </div>
            <Link to="/search" className="hidden sm:flex items-center gap-1 text-sm text-primary-600 font-medium no-underline hover:text-primary-700">
              View all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="flex overflow-x-auto gap-3 no-scrollbar pb-2 sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:overflow-visible">
            {CATEGORIES.map((cat) => (
              <Link key={cat.id} to={cat.id === 'emergency' ? '/emergency' : cat.id === 'mess' || cat.id === 'tiffin' ? '/food' : cat.id === 'brokers' || cat.id === 'medical' ? '/services' : '/find-stay'} className="no-underline shrink-0 w-40 sm:w-auto">
                <div className="bg-neutral-50 hover:bg-primary-50 border border-neutral-200 hover:border-primary-200 rounded-2xl p-4 transition-all duration-300 cursor-pointer group h-full">
                  <div className="text-3xl mb-3">{cat.icon}</div>
                  <h3 className="text-sm font-semibold text-neutral-900 m-0 mb-1 group-hover:text-primary-700">{cat.title}</h3>
                  <p className="text-xs text-neutral-500 m-0 leading-relaxed">{cat.description}</p>
                  {cat.count && (
                    <p className="text-xs text-neutral-400 m-0 mt-2">{cat.count} listings</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED PROPERTIES ========== */}
      <section className="py-12 sm:py-16 bg-neutral-50" id="featured-properties">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">Popular places to stay</h2>
              <p className="text-neutral-500 text-sm m-0">Verified accommodations in Indore</p>
            </div>
            <Link to="/find-stay" className="hidden sm:flex items-center gap-1 text-sm text-primary-600 font-medium no-underline hover:text-primary-700">
              See all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {PROPERTIES.slice(0, 4).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="sm:hidden mt-6 text-center">
            <Link to="/find-stay" className="inline-flex items-center gap-1 text-sm text-primary-600 font-medium no-underline">
              See all properties <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== FOOD SECTION ========== */}
      <section className="py-12 sm:py-16 bg-white" id="food-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">Eat well, stay healthy</h2>
              <p className="text-neutral-500 text-sm m-0">Tiffin services & mess options near you</p>
            </div>
            <Link to="/food" className="hidden sm:flex items-center gap-1 text-sm text-primary-600 font-medium no-underline hover:text-primary-700">
              Explore food <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOOD_PROVIDERS.slice(0, 3).map((provider) => (
              <FoodCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY BACHELORHUB ========== */}
      <section className="py-12 sm:py-16 bg-neutral-50" id="why-bachelorhub">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-2">Why BachelorHub?</h2>
            <p className="text-neutral-500 text-sm m-0 max-w-md mx-auto">One platform for everything you need when moving to a new city</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <BadgeCheck size={24} className="text-primary-600" />, title: 'Verified Listings', desc: 'Every property and food provider is personally verified by our team.' },
              { icon: <Shield size={24} className="text-green-600" />, title: 'Safe & Secure', desc: 'Background-checked owners and service providers for your peace of mind.' },
              { icon: <Utensils size={24} className="text-amber-600" />, title: 'Food You Love', desc: 'From home-cooked tiffin to mess subscriptions — meals that feel like home.' },
              { icon: <HomeIcon size={24} className="text-purple-600" />, title: 'All-in-One', desc: 'PG, flat, food, medical, emergency — everything under one roof.' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-neutral-200 hover:shadow-card-hover transition-all duration-300">
                <div className="w-12 h-12 bg-neutral-50 rounded-xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-neutral-900 m-0 mb-1.5">{item.title}</h3>
                <p className="text-sm text-neutral-500 m-0 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-primary-700 to-primary-900" id="cta-banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white m-0 mb-3">Ready to find your new home?</h2>
          <p className="text-primary-200 text-sm m-0 mb-6 max-w-md mx-auto">Join thousands of students and professionals who found their perfect stay through BachelorHub.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/find-stay" className="px-6 py-3 bg-white text-primary-700 rounded-xl text-sm font-semibold hover:bg-primary-50 transition-colors no-underline">
              Browse Properties
            </Link>
            <Link to="/login" className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors no-underline">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
