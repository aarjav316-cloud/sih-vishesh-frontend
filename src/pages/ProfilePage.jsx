import { Link } from 'react-router-dom';
import { User, Heart, Clock, MessageSquare, Bell, Settings, Shield, HelpCircle, LogOut, ChevronRight, MapPin, Briefcase, Mail } from 'lucide-react';
import { DEMO_USER } from '../data/mockData';

const MENU_ITEMS = [
  { icon: Heart, label: 'Saved items', path: '/saved', badge: '3' },
  { icon: Clock, label: 'Recently viewed', path: '#', badge: null },
  { icon: MessageSquare, label: 'My inquiries', path: '#', badge: '2' },
  { icon: Bell, label: 'Notifications', path: '/notifications', badge: '4' },
  { icon: Settings, label: 'Preferences', path: '#', badge: null },
  { icon: Shield, label: 'Privacy', path: '#', badge: null },
  { icon: HelpCircle, label: 'Help & support', path: '#', badge: null },
];

export default function ProfilePage() {
  return (
    <div className="animate-fade-in">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-card p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-neutral-100 shrink-0">
              <img src={DEMO_USER.avatar} alt={DEMO_USER.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 m-0 mb-0.5">{DEMO_USER.name}</h1>
              <div className="space-y-0.5">
                <p className="text-sm text-neutral-500 m-0 flex items-center gap-1.5">
                  <Mail size={13} className="shrink-0" />
                  {DEMO_USER.email}
                </p>
                <p className="text-sm text-neutral-500 m-0 flex items-center gap-1.5">
                  <MapPin size={13} className="shrink-0" />
                  {DEMO_USER.city}
                </p>
                <p className="text-sm text-neutral-500 m-0 flex items-center gap-1.5">
                  <Briefcase size={13} className="shrink-0" />
                  {DEMO_USER.type}
                </p>
              </div>
            </div>
          </div>
          <button className="w-full mt-5 py-2.5 bg-primary-50 text-primary-700 rounded-xl text-sm font-medium hover:bg-primary-100 transition border-0 cursor-pointer">
            Edit Profile
          </button>
          <p className="text-xs text-neutral-400 text-center mt-2 m-0">This is demo content — no real user data.</p>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-card overflow-hidden mb-6">
          {MENU_ITEMS.map((item, i) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center justify-between px-5 py-4 hover:bg-neutral-50 transition no-underline ${
                i < MENU_ITEMS.length - 1 ? 'border-b border-neutral-100' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} className="text-neutral-500" />
                <span className="text-sm font-medium text-neutral-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">{item.badge}</span>
                )}
                <ChevronRight size={16} className="text-neutral-400" />
              </div>
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 hover:border-red-200 transition cursor-pointer">
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}
