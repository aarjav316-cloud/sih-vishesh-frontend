import { Heart, Star } from 'lucide-react';

export default function FoodCard({ provider }) {
  const { name, type, cuisine, veg, pricePerMeal, monthlyPrice, deliveryArea, rating, reviews, timing, image } = provider;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group" id={`food-card-${provider.id}`}>
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${veg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {veg ? '🟢 Veg' : '🔴 Non-veg'}
        </span>
        <button
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-neutral-400 hover:text-red-500 transition-colors border-0 cursor-pointer"
          aria-label="Save food provider"
        >
          <Heart size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-md text-xs font-medium">{type}</span>
        </div>
        <h3 className="text-base font-semibold text-neutral-900 mb-1 m-0">{name}</h3>
        <p className="text-sm text-neutral-500 mb-2 m-0">{cuisine}</p>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-lg font-bold text-neutral-900">₹{pricePerMeal}</span>
          <span className="text-sm text-neutral-400">/meal</span>
          <span className="text-xs text-neutral-300 mx-1">|</span>
          <span className="text-sm font-medium text-neutral-600">₹{monthlyPrice.toLocaleString()}/mo</span>
        </div>

        <div className="flex items-center gap-1.5 mb-2">
          <Star size={14} className="text-amber-400 fill-amber-400" />
          <span className="text-sm font-medium text-neutral-700">{rating}</span>
          <span className="text-sm text-neutral-400">· {reviews} reviews</span>
        </div>

        <p className="text-xs text-neutral-500 mb-2 m-0">🕐 {timing}</p>
        <p className="text-xs text-neutral-400 m-0">📍 {deliveryArea}</p>

        <button className="w-full mt-3 py-2.5 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors border-0 cursor-pointer">
          View Menu & Subscribe
        </button>
      </div>
    </div>
  );
}
