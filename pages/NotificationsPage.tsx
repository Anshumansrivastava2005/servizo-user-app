import React from 'react';
import { Bell, Tag, Info, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';
import { TranslationDictionary } from '../types';
// Add missing import for Logo component
import Logo from '../components/Logo';

interface NotificationsPageProps {
  translations: TranslationDictionary;
}

interface Notification {
  id: string;
  type: 'offer' | 'status' | 'info' | 'alert';
  title: string;
  message: string;
  time: string;
  isUnread: boolean;
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({ translations }) => {
  const [notifications, setNotifications] = React.useState<Notification[]>([
    {
      id: '1',
      type: 'status',
      title: 'Booking Accepted',
      message: 'Rajesh Electricals has accepted your request for "Switchboard repair".',
      time: 'Just now',
      isUnread: true
    },
    {
      id: '2',
      type: 'offer',
      title: 'Flat 20% OFF!',
      message: 'Use code FESTIVE20 for all cleaning services this weekend.',
      time: '2 hours ago',
      isUnread: true
    },
    {
      id: '3',
      type: 'info',
      title: 'Safety First',
      message: 'Remember to verify the service professional\'s ID before allowing entry.',
      time: '1 day ago',
      isUnread: false
    },
    {
      id: '4',
      type: 'alert',
      title: 'Payment Failed',
      message: 'Your recent attempt to pay via UPI was unsuccessful. Please try again.',
      time: '2 days ago',
      isUnread: false
    }
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isUnread: false })));
  };

  const deleteNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'offer': return <Tag className="text-orange-500" size={20} />;
      case 'status': return <CheckCircle2 className="text-green-500" size={20} />;
      case 'alert': return <AlertCircle className="text-red-500" size={20} />;
      default: return <Info className="text-blue-500" size={20} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen animate-fade-in flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex items-center justify-between shadow-sm">
        <h1 className="text-xl font-bold text-brand-dark">{translations.notificationsTitle}</h1>
        {notifications.some(n => n.isUnread) && (
           <button 
             onClick={markAllRead}
             className="text-xs font-bold text-brand-red uppercase tracking-wider px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
           >
             Mark all as read
           </button>
        )}
      </div>

      <div className="flex-1 p-4 space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div 
              key={notif.id}
              className={`relative bg-white p-4 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md flex items-start gap-4 ${notif.isUnread ? 'ring-1 ring-red-100 bg-red-50/10' : ''}`}
            >
              {/* Unread dot */}
              {notif.isUnread && (
                <div className="absolute top-4 left-2 w-1.5 h-1.5 bg-brand-red rounded-full"></div>
              )}
              
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                notif.type === 'offer' ? 'bg-orange-50' : 
                notif.type === 'status' ? 'bg-green-50' : 
                notif.type === 'alert' ? 'bg-red-50' : 'bg-blue-50'
              }`}>
                {getIcon(notif.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className={`text-sm font-bold truncate pr-2 ${notif.isUnread ? 'text-brand-dark' : 'text-gray-600'}`}>
                    {notif.title}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">{notif.time}</span>
                </div>
                <p className={`text-xs leading-relaxed ${notif.isUnread ? 'text-gray-700' : 'text-gray-500'}`}>
                  {notif.message}
                </p>
              </div>

              <button 
                onClick={(e) => deleteNotification(notif.id, e)}
                className="text-gray-300 hover:text-red-500 transition-colors p-1"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center opacity-50">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
               <Bell size={32} className="text-gray-400" />
            </div>
            <p className="font-bold text-gray-500">No new alerts</p>
            <p className="text-xs text-gray-400">We'll notify you when something important happens.</p>
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div className="p-8 text-center opacity-30">
        <Logo variant="icon" theme="brand" className="mx-auto grayscale" />
      </div>
    </div>
  );
};

export default NotificationsPage;