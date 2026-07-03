import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Upload,
  FileText,
  XCircle,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { notificationsData as initialData } from '../../data/notificationsData';

const NotificationPanel = ({ onClose }) => {
  const ref = useRef(null);
  const [items, setItems] = useState(initialData);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const unread = items.filter((n) => !n.read).length;
  const markAll = () => setItems((p) => p.map((n) => ({ ...n, read: true })));

  const iconMap = {
    upload: Upload,
    report: FileText,
    alert: XCircle,
    warning: AlertCircle,
    success: CheckCircle,
  };

  const colorMap = {
    upload: '#7C3AED',
    report: '#3B82F6',
    alert: '#DC2626',
    warning: '#F59E0B',
    success: '#059669',
  };

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-[rgba(109,40,217,0.12)] shadow-xl shadow-purple-100/40 z-50 overflow-hidden animate-slide-down"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[rgba(109,40,217,0.12)]">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-[#1E1B4B] text-sm">Notifications</h3>
          {unread > 0 && (
            <span className="bg-[#7C3AED] text-white text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">
              {unread}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unread > 0 && (
            <button
              onClick={markAll}
              className="text-xs text-[#7C3AED] font-semibold hover:underline"
            >
              Mark all read
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[#6D28D9] hover:text-[#1E1B4B]"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-[rgba(109,40,217,0.08)]">
        {items.map((n) => {
          const Icon = iconMap[n.type];
          return (
            <div
              key={n.id}
              onClick={() =>
                setItems((p) =>
                  p.map((x) => (x.id === n.id ? { ...x, read: true } : x))
                )
              }
              className={`flex gap-3 px-4 py-3.5 cursor-pointer hover:bg-[#EDE9FE]/30 transition-colors ${
                !n.read ? 'bg-[rgba(124,58,237,0.04)]' : ''
              }`}
            >
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: colorMap[n.type] + '18' }}
              >
                <Icon size={13} style={{ color: colorMap[n.type] }} />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-xs leading-tight ${
                    !n.read ? 'font-bold text-[#1E1B4B]' : 'font-semibold text-[#1E1B4B]'
                  }`}
                >
                  {n.title}
                </p>
                <p className="text-xs text-[#6D28D9] mt-0.5 leading-snug">
                  {n.body}
                </p>
                <p className="text-xs text-[#6D28D9]/70 mt-1 font-mono">{n.time}</p>
              </div>
              {!n.read && (
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full shrink-0 mt-1.5" />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[rgba(109,40,217,0.12)] text-center">
        <button className="text-xs text-[#7C3AED] font-semibold hover:underline">
          View all notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationPanel;