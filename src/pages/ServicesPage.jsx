import { useState } from 'react';
import BrokerCard from '../components/BrokerCard';
import ServiceCard from '../components/ServiceCard';
import { BROKERS, LOCAL_SERVICES } from '../data/mockData';

const SERVICE_TABS = ['All Services', 'Brokers', 'Medical', 'Daily Needs', 'Mobility', 'Other'];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('All Services');

  const allServices = [...LOCAL_SERVICES.medical, ...LOCAL_SERVICES.daily, ...LOCAL_SERVICES.mobility, ...LOCAL_SERVICES.other];

  const getServicesByTab = () => {
    switch (activeTab) {
      case 'Medical': return LOCAL_SERVICES.medical;
      case 'Daily Needs': return LOCAL_SERVICES.daily;
      case 'Mobility': return LOCAL_SERVICES.mobility;
      case 'Other': return LOCAL_SERVICES.other;
      default: return allServices;
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-1">Local Services</h1>
          <p className="text-neutral-500 text-sm m-0">Everything you need, right around the corner</p>

          {/* Tabs */}
          <div className="flex overflow-x-auto gap-2 mt-5 no-scrollbar pb-1">
            {SERVICE_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border-0 cursor-pointer transition-all ${
                  activeTab === tab
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Broker Section */}
        {(activeTab === 'All Services' || activeTab === 'Brokers') && (
          <div className="mb-10">
            <div className="flex items-end justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-neutral-900 m-0 mb-0.5">Find a trusted broker</h2>
                <p className="text-sm text-neutral-500 m-0">{BROKERS.length} verified brokers in Indore</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {BROKERS.map((broker) => (
                <BrokerCard key={broker.id} broker={broker} />
              ))}
            </div>
          </div>
        )}

        {/* Local Services */}
        {activeTab !== 'Brokers' && (
          <>
            {(activeTab === 'All Services' || activeTab === 'Medical') && (
              <ServiceSection title="Medical" subtitle="Pharmacies, hospitals & clinics" services={LOCAL_SERVICES.medical} />
            )}
            {(activeTab === 'All Services' || activeTab === 'Daily Needs') && (
              <ServiceSection title="Daily Needs" subtitle="Grocery, laundry, utilities" services={LOCAL_SERVICES.daily} />
            )}
            {(activeTab === 'All Services' || activeTab === 'Mobility') && (
              <ServiceSection title="Mobility" subtitle="Transport & vehicles" services={LOCAL_SERVICES.mobility} />
            )}
            {(activeTab === 'All Services' || activeTab === 'Other') && (
              <ServiceSection title="Other" subtitle="Salon, gym, printing & more" services={LOCAL_SERVICES.other} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ServiceSection({ title, subtitle, services }) {
  return (
    <div className="mb-10">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-neutral-900 m-0 mb-0.5">{title}</h2>
        <p className="text-sm text-neutral-500 m-0">{subtitle}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
