import { useState } from 'react';
import { Bell as BellIcon, Check } from 'lucide-react';
import { EmptyState } from '../components/States';
import { NOTIFICATIONS } from '../data/mockData';

export default function NotificationsPage() {
  const [showEmpty, setShowEmpty] = useState(false);

  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <div className="animate-fade-in">
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 m-0 mb-0.5">Notifications</h1>
              <p className="text-neutral-500 text-sm m-0">{unreadCount} unread</p>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-primary-600 font-medium bg-primary-50 rounded-lg border-0 cursor-pointer hover:bg-primary-100 transition">
              <Check size={14} />
              Mark all read
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Toggle */}
        <div className="mb-4">
          <button
            onClick={() => setShowEmpty(!showEmpty)}
            className="text-xs px-3 py-1.5 bg-neutral-100 rounded-lg text-neutral-500 border-0 cursor-pointer hover:bg-neutral-200 transition"
          >
            {showEmpty ? 'Show Notifications' : 'Preview Empty State'}
          </button>
        </div>

        {showEmpty ? (
          <EmptyState
            icon={BellIcon}
            title="No notifications"
            description="You're all caught up! We'll notify you when something happens."
            ctaLabel="Browse listings"
            ctaPath="/"
          />
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-card overflow-hidden">
            {NOTIFICATIONS.map((notif, i) => (
              <div
                key={notif.id}
                className={`flex items-start gap-3 px-5 py-4 transition hover:bg-neutral-50 ${
                  i < NOTIFICATIONS.length - 1 ? 'border-b border-neutral-100' : ''
                } ${!notif.read ? 'bg-primary-50/30' : ''}`}
                id={`notification-${notif.id}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${!notif.read ? 'bg-primary-100' : 'bg-neutral-100'}`}>
                  {notif.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm m-0 ${!notif.read ? 'text-neutral-900 font-medium' : 'text-neutral-600'}`}>{notif.title}</p>
                  <p className="text-xs text-neutral-400 m-0 mt-1">{notif.time}</p>
                </div>
                {!notif.read && (
                  <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 shrink-0" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
