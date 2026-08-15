import { Star, Phone, Navigation } from 'lucide-react';

export default function ServiceCard({ service }) {
  const { name, category, distance, open, rating, address, icon } = service;

  return (
    <div className="bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover transition-all duration-300 p-4" id={`service-card-${service.id}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center text-lg shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <h4 className="text-sm font-semibold text-neutral-900 m-0 truncate">{name}</h4>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${open ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
              {open ? 'Open' : 'Closed'}
            </span>
          </div>
          <p className="text-xs text-neutral-400 m-0 mb-1.5">{category} · {distance}</p>

          <div className="flex items-center gap-1 mb-2">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-neutral-600">{rating}</span>
          </div>

          <p className="text-xs text-neutral-500 m-0 mb-3">{address}</p>

          <div className="flex gap-2">
            <button className="flex-1 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-xs font-medium hover:bg-primary-100 transition-colors border-0 cursor-pointer flex items-center justify-center gap-1">
              <Phone size={12} />
              Call
            </button>
            <button className="flex-1 py-1.5 bg-neutral-100 text-neutral-600 rounded-lg text-xs font-medium hover:bg-neutral-200 transition-colors border-0 cursor-pointer flex items-center justify-center gap-1">
              <Navigation size={12} />
              Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
