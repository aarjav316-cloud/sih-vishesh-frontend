import { Star, BadgeCheck, Heart, Phone, MapPin, Briefcase } from 'lucide-react';

export default function BrokerCard({ broker }) {
  const { name, company, areas, propertyTypes, experience, rating, listings, verified, phone, avatar } = broker;

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-card hover:shadow-card-hover transition-all duration-300 p-5" id={`broker-card-${broker.id}`}>
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
          <img src={avatar} alt={name} className="w-full h-full object-cover" loading="lazy" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-base font-semibold text-neutral-900 m-0 truncate">{name}</h3>
            {verified && <BadgeCheck size={16} className="text-primary-600 shrink-0" />}
          </div>
          <p className="text-sm text-neutral-500 m-0 mb-1">{company}</p>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Star size={13} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-medium text-neutral-700">{rating}</span>
            </div>
            <span className="text-neutral-300 text-xs">|</span>
            <div className="flex items-center gap-1 text-sm text-neutral-500">
              <Briefcase size={13} />
              <span>{experience} yrs</span>
            </div>
            <span className="text-neutral-300 text-xs">|</span>
            <span className="text-sm text-neutral-500">{listings} listings</span>
          </div>

          {/* Areas */}
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin size={13} className="text-neutral-400 shrink-0" />
            <p className="text-xs text-neutral-500 m-0 truncate">{areas.join(' · ')}</p>
          </div>

          {/* Property Types */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {propertyTypes.map((t) => (
              <span key={t} className="px-2 py-0.5 bg-neutral-100 rounded-md text-xs text-neutral-600">{t}</span>
            ))}
          </div>

          {/* Phone */}
          <p className="text-sm text-neutral-500 m-0 mb-3 font-mono">{phone}</p>

          {/* CTAs */}
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors border-0 cursor-pointer flex items-center justify-center gap-1.5">
              <Phone size={14} />
              Contact
            </button>
            <button className="px-3 py-2 border border-neutral-200 rounded-xl text-neutral-600 hover:bg-neutral-50 transition-colors bg-transparent cursor-pointer" aria-label="Save broker">
              <Heart size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
