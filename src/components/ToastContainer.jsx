import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export default function ToastContainer() {
  const { notifications, removeNotification } = useNotifications();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm">
      {notifications.map((notif) => {
        const { id, message, type } = notif;

        // Determine styling based on notification type
        let bgStyle = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800';
        let iconColor = 'text-blue-500';
        let Icon = Info;

        if (type === 'success') {
          bgStyle = 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/50';
          iconColor = 'text-emerald-500';
          Icon = CheckCircle;
        } else if (type === 'error') {
          bgStyle = 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/50';
          iconColor = 'text-rose-500';
          Icon = AlertCircle;
        } else if (type === 'warning') {
          bgStyle = 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/50';
          iconColor = 'text-amber-500';
          Icon = AlertTriangle;
        }

        return (
          <div
            key={id}
            className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md animate-slide-in transition-all duration-300 ${bgStyle}`}
            role="alert"
          >
            <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-300">
              {message}
            </div>
            <button
              onClick={() => removeNotification(id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg p-0.5 transition-colors"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
