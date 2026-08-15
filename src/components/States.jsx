import { Link } from 'react-router-dom';
import { SearchX, Frown, WifiOff, Heart, Bell, RefreshCw } from 'lucide-react';

export function EmptyState({ icon: Icon = SearchX, title, description, ctaLabel, ctaPath, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-16 px-6 ${className}`}>
      <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4">
        <Icon size={28} className="text-neutral-400" />
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-1 m-0">{title}</h3>
      <p className="text-sm text-neutral-500 max-w-sm mb-4 m-0">{description}</p>
      {ctaLabel && ctaPath && (
        <Link to={ctaPath} className="px-5 py-2.5 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors no-underline">
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorState({ onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-16 h-16 bg-error-50 rounded-2xl flex items-center justify-center mb-4">
        <WifiOff size={28} className="text-error-500" />
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-1 m-0">Something went wrong</h3>
      <p className="text-sm text-neutral-500 max-w-sm mb-4 m-0">We couldn't load this content right now. Please try again.</p>
      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors border-0 cursor-pointer"
      >
        <RefreshCw size={16} />
        Try again
      </button>
    </div>
  );
}
