import { Heart, Star, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PropertyCard({ property }) {
  const { id, name, type, location, rent, deposit, rating, reviews, amenities, gender, food, verified, image, available } = property;

  return (
    <Link to={`/property/${id}`} className="group block no-underline" id={`property-card-${id}`}>
      <div className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {verified && (
              <span className="flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-primary-700">
                <BadgeCheck size={12} /> Verified
              </span>
            )}
            {!available && (
              <span className="px-2 py-1 bg-neutral-900/70 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                Unavailable
              </span>
            )}
          </div>
          {/* Favorite */}
          <button
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-neutral-400 hover:text-red-500 transition-colors border-0 cursor-pointer"
            aria-label="Save property"
            onClick={(e) => e.preventDefault()}
          >
            <Heart size={16} />
          </button>
          {/* Gender tag */}
          {gender && gender !== 'Any' && (
            <span className="absolute bottom-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-neutral-700">
              {gender}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-base font-semibold text-neutral-900 line-clamp-1 m-0">{name}</h3>
          </div>
          <p className="text-sm text-neutral-500 mb-2 m-0">{type} · {location}</p>

          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-lg font-bold text-neutral-900">₹{rent.toLocaleString()}</span>
            <span className="text-sm text-neutral-400">/month</span>
          </div>

          <div className="flex items-center gap-1.5 mb-3">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-medium text-neutral-700">{rating}</span>
            <span className="text-sm text-neutral-400">· {reviews} reviews</span>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-1.5">
            {amenities.slice(0, 3).map((amenity) => (
              <span key={amenity} className="px-2 py-0.5 bg-neutral-100 rounded-md text-xs text-neutral-600">
                {amenity}
              </span>
            ))}
            {amenities.length > 3 && (
              <span className="px-2 py-0.5 bg-neutral-100 rounded-md text-xs text-neutral-500">
                +{amenities.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
