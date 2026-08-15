import { useState } from 'react';
import { AlertTriangle, Phone } from 'lucide-react';
import Modal from '../components/Modal';
import { EMERGENCY_SERVICES } from '../data/mockData';

export default function EmergencyPage() {
  const [sosModal, setSosModal] = useState(false);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertTriangle size={22} className="text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0">Emergency & SOS</h1>
              <p className="text-neutral-600 text-sm m-0">Quick access to essential emergency services</p>
            </div>
          </div>

          {/* SOS Button */}
          <button
            onClick={() => setSosModal(true)}
            className="mt-4 px-6 py-3 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition border-0 cursor-pointer shadow-lg shadow-red-600/20 flex items-center gap-2"
          >
            <Phone size={18} />
            SOS — Emergency Help
          </button>
        </div>
      </div>

      {/* Emergency Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {EMERGENCY_SERVICES.map((service) => (
            <div key={service.id} className={`rounded-2xl border p-5 transition-all duration-300 hover:shadow-card-hover cursor-pointer ${service.color}`} id={`emergency-card-${service.id}`}>
              <div className="text-3xl mb-3">{service.icon}</div>
              <h3 className="text-base font-semibold m-0 mb-1">{service.title}</h3>
              <p className="text-sm opacity-80 m-0 mb-3">{service.description}</p>
              {service.number && (
                <p className="text-xs font-medium opacity-60 m-0 bg-white/50 inline-block px-2 py-1 rounded-md">{service.number}</p>
              )}
              <button className="mt-3 w-full py-2.5 bg-white/80 rounded-xl text-sm font-medium border-0 cursor-pointer hover:bg-white transition flex items-center justify-center gap-1.5">
                <Phone size={14} />
                {service.number ? 'Call Now' : 'Find Nearby'}
              </button>
            </div>
          ))}
        </div>

        {/* Safety Tips */}
        <div className="mt-10 bg-amber-50 rounded-2xl border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-neutral-900 m-0 mb-3">🛡️ Safety Tips</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              'Always share your live location with a trusted contact when visiting a new property.',
              'Keep your landlord and local police station numbers saved.',
              'Register at your local police station when moving to a new city.',
              'Keep your ID documents and emergency contacts easily accessible.',
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm text-neutral-700">
                <span className="text-amber-500 font-bold">{i + 1}.</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SOS Modal */}
      <Modal isOpen={sosModal} onClose={() => setSosModal(false)} title="SOS Confirmation" size="sm">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={32} className="text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 m-0 mb-2">This is a demo SOS feature</h3>
          <p className="text-sm text-neutral-500 m-0 mb-6">
            No real emergency service will be contacted. In a real scenario, this would connect you to the nearest emergency responders.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setSosModal(false)} className="flex-1 py-3 bg-neutral-100 text-neutral-700 rounded-xl text-sm font-medium border-0 cursor-pointer hover:bg-neutral-200 transition">
              Cancel
            </button>
            <button onClick={() => setSosModal(false)} className="flex-1 py-3 bg-red-600 text-white rounded-xl text-sm font-medium border-0 cursor-pointer hover:bg-red-700 transition">
              Continue Demo
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
