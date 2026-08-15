import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Heart, Bell, User, Search, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/find-stay', label: 'Find Stay' },
    { path: '/food', label: 'Food' },
    { path: '/services', label: 'Services' },
    { path: '/emergency', label: 'Emergency' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline shrink-0">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-xl font-bold text-neutral-900 tracking-tight">
              Bachelor<span className="text-primary-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors no-underline ${
                  isActive(link.path)
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-2">
            {/* Location */}
            <button
              onClick={() => setLocationOpen(!locationOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-neutral-600 hover:bg-neutral-100 transition-colors border-0 bg-transparent cursor-pointer"
            >
              <MapPin size={16} className="text-primary-600" />
              <span>Indore</span>
              <ChevronDown size={14} />
            </button>

            <Link to="/saved" className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 transition-colors" aria-label="Saved">
              <Heart size={20} />
            </Link>
            <Link to="/notifications" className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 transition-colors relative" aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-600 rounded-full"></span>
            </Link>
            <Link to="/profile" className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 transition-colors" aria-label="Profile">
              <User size={20} />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors border-0 bg-transparent cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Location Dropdown */}
      {locationOpen && (
        <div className="absolute top-16 right-4 md:right-auto md:left-1/2 md:-translate-x-1/2 bg-white rounded-xl shadow-modal border border-neutral-200 p-4 w-72 z-50 animate-fade-in">
          <p className="text-sm font-semibold text-neutral-900 mb-3">Select your city</p>
          {['Indore', 'Bhopal'].map((city) => (
            <button
              key={city}
              onClick={() => setLocationOpen(false)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-primary-50 hover:text-primary-700 transition-colors border-0 bg-transparent cursor-pointer text-neutral-700 flex items-center gap-2"
            >
              <MapPin size={14} className="text-neutral-400" />
              {city}, Madhya Pradesh
            </button>
          ))}
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors no-underline ${
                  isActive(link.path)
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-neutral-100 px-4 py-3 flex items-center gap-2">
            <MapPin size={16} className="text-primary-600" />
            <span className="text-sm text-neutral-600">Indore, Madhya Pradesh</span>
          </div>
        </div>
      )}
    </nav>
  );
}
