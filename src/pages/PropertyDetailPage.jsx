import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Star, BadgeCheck, MapPin, ChevronLeft, ChevronRight, Phone, Calendar, MessageSquare, X } from 'lucide-react';
import Modal from '../components/Modal';
import { PROPERTY_DETAIL } from '../data/mockData';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const property = PROPERTY_DETAIL;
  const [currentImage, setCurrentImage] = useState(0);
  const [contactModal, setContactModal] = useState(false);
  const [callbackModal, setCallbackModal] = useState(false);

  return (
    <div className="animate-fade-in pb-24 md:pb-0">
      {/* Top Bar */}
      <div className="bg-white border-b border-neutral-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link to="/find-stay" className="flex items-center gap-2 text-sm text-neutral-600 no-underline hover:text-neutral-900 transition">
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Back to listings</span>
          </Link>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 transition border-0 bg-transparent cursor-pointer" aria-label="Share">
              <Share2 size={18} />
            </button>
            <button className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-red-500 transition border-0 bg-transparent cursor-pointer" aria-label="Save">
              <Heart size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[16/9] mb-6" id="property-gallery">
              <img
                src={property.images[currentImage]}
                alt={`${property.name} - Image ${currentImage + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setCurrentImage(Math.max(0, currentImage - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-neutral-700 border-0 cursor-pointer hover:bg-white transition shadow-md"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setCurrentImage(Math.min(property.images.length - 1, currentImage + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-neutral-700 border-0 cursor-pointer hover:bg-white transition shadow-md"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {property.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-2 h-2 rounded-full border-0 cursor-pointer transition ${i === currentImage ? 'bg-white w-5' : 'bg-white/50'}`}
                    aria-label={`View image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 cursor-pointer transition ${i === currentImage ? 'border-primary-600' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Title Block */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                {property.verified && (
                  <span className="flex items-center gap-1 px-2.5 py-1 bg-primary-50 rounded-full text-xs font-medium text-primary-700">
                    <BadgeCheck size={12} /> Verified
                  </span>
                )}
                <span className="px-2.5 py-1 bg-neutral-100 rounded-full text-xs font-medium text-neutral-600">{property.type}</span>
                <span className="px-2.5 py-1 bg-neutral-100 rounded-full text-xs font-medium text-neutral-600">{property.gender}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">{property.name}</h1>
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <MapPin size={14} />
                <span>{property.location}</span>
                <span className="text-neutral-300">·</span>
                <span>{property.distance}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Star size={16} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-semibold text-neutral-800">{property.rating}</span>
                <span className="text-sm text-neutral-400">· {property.reviews} reviews</span>
              </div>
            </div>

            {/* About */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-900 m-0 mb-3">About this property</h2>
              <p className="text-sm text-neutral-600 leading-relaxed m-0">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-900 m-0 mb-3">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {property.amenities.map((a) => (
                  <div key={a.name} className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border ${a.available ? 'bg-neutral-50 border-neutral-200 text-neutral-700' : 'bg-neutral-50 border-neutral-100 text-neutral-400 line-through'}`}>
                    <span className="text-lg">{a.icon}</span>
                    <span className="text-sm">{a.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Options */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-900 m-0 mb-3">Room options</h2>
              <div className="space-y-3">
                {property.roomOptions.map((room) => (
                  <div key={room.type} className={`flex items-center justify-between p-4 rounded-xl border ${room.available ? 'bg-white border-neutral-200' : 'bg-neutral-50 border-neutral-100'}`}>
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 m-0">{room.type}</h4>
                      <p className="text-xs text-neutral-500 m-0 mt-0.5">Deposit: ₹{room.deposit.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-neutral-900 m-0">₹{room.rent.toLocaleString()}<span className="text-xs font-normal text-neutral-400">/mo</span></p>
                      <span className={`text-xs font-medium ${room.available ? 'text-green-600' : 'text-neutral-400'}`}>
                        {room.available ? 'Available' : 'Occupied'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* House Rules */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-900 m-0 mb-3">House rules</h2>
              <ul className="space-y-2 list-none p-0 m-0">
                {property.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 shrink-0" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            {/* Nearby */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-neutral-900 m-0 mb-3">Nearby</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.nearby.map((place) => (
                  <div key={place.name} className="bg-neutral-50 rounded-xl p-3 border border-neutral-100">
                    <p className="text-xs text-neutral-400 m-0 mb-0.5">{place.type}</p>
                    <p className="text-sm font-medium text-neutral-800 m-0">{place.name}</p>
                    <p className="text-xs text-neutral-500 m-0 mt-0.5">{place.distance}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== STICKY SIDEBAR ===== */}
          <div className="hidden lg:block">
            <div className="sticky top-32 bg-white rounded-2xl border border-neutral-200 shadow-card p-6">
              <div className="mb-4">
                <p className="text-xs text-neutral-400 m-0">Starting from</p>
                <p className="text-2xl font-bold text-neutral-900 m-0">₹{property.roomOptions[1].rent.toLocaleString()}<span className="text-sm font-normal text-neutral-400">/month</span></p>
              </div>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Security Deposit</span>
                  <span className="font-medium text-neutral-800">₹{property.roomOptions[1].deposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Maintenance</span>
                  <span className="font-medium text-neutral-800">₹{property.maintenance}/mo</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Availability</span>
                  <span className="font-medium text-green-600">Available</span>
                </div>
              </div>
              <div className="space-y-2">
                <button onClick={() => setContactModal(true)} className="w-full py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition border-0 cursor-pointer flex items-center justify-center gap-2">
                  <Phone size={16} />
                  Contact Owner
                </button>
                <button onClick={() => setCallbackModal(true)} className="w-full py-3 bg-primary-50 text-primary-700 rounded-xl text-sm font-semibold hover:bg-primary-100 transition border-0 cursor-pointer flex items-center justify-center gap-2">
                  <MessageSquare size={16} />
                  Request Callback
                </button>
                <button className="w-full py-3 bg-neutral-100 text-neutral-700 rounded-xl text-sm font-semibold hover:bg-neutral-200 transition border-0 cursor-pointer flex items-center justify-center gap-2">
                  <Calendar size={16} />
                  Schedule Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 z-40 md:hidden">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-lg font-bold text-neutral-900 m-0">₹{property.roomOptions[1].rent.toLocaleString()}<span className="text-xs font-normal text-neutral-400">/mo</span></p>
          </div>
          <div className="flex-1 flex gap-2">
            <button onClick={() => setContactModal(true)} className="flex-1 py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition border-0 cursor-pointer">
              Contact Owner
            </button>
            <button onClick={() => setCallbackModal(true)} className="px-4 py-3 border border-primary-600 text-primary-600 rounded-xl text-sm font-semibold hover:bg-primary-50 transition bg-transparent cursor-pointer">
              Callback
            </button>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      <Modal isOpen={contactModal} onClose={() => setContactModal(false)} title="Contact Owner" size="sm">
        <div className="space-y-4">
          <input type="text" placeholder="Your name" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200" />
          <input type="tel" placeholder="Phone number" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200" />
          <textarea placeholder="Your message (optional)" rows={3} className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200 resize-none" />
          <button className="w-full py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition border-0 cursor-pointer">
            Send Message
          </button>
          <p className="text-xs text-neutral-400 text-center m-0">This is a demo — no message will be sent.</p>
        </div>
      </Modal>

      {/* Callback Modal */}
      <Modal isOpen={callbackModal} onClose={() => setCallbackModal(false)} title="Request Callback" size="sm">
        <div className="space-y-4">
          <input type="text" placeholder="Your name" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200" />
          <input type="tel" placeholder="Phone number" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200" />
          <select className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none appearance-none text-neutral-600">
            <option>Preferred time</option>
            <option>Morning (9 AM - 12 PM)</option>
            <option>Afternoon (12 PM - 4 PM)</option>
            <option>Evening (4 PM - 8 PM)</option>
          </select>
          <button className="w-full py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition border-0 cursor-pointer">
            Request Callback
          </button>
          <p className="text-xs text-neutral-400 text-center m-0">This is a demo — no callback will be initiated.</p>
        </div>
      </Modal>
    </div>
  );
}
