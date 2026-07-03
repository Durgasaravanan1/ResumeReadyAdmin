import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Bell,
  Menu,
  Building2,
  Settings,
  LogOut,
} from 'lucide-react';
import ImageWithFallback from './components/common/ImageWithFallback';
import logo from './assets/logo.png';
import DashboardView from './components/dashboard/DashboardView';
import StudentsView from './components/students/StudentsView';
import ReportsView from './components/reports/ReportsView';
import PurchaseView from './components/purchase/PurchaseView';
import SettingsView from './components/settings/SettingsView';
import NotificationPanel from './components/common/NotificationPanel';
import SignIn from './components/auth/SignIn';
import { notificationsData } from './data/notificationsData';
import './App.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'purchase', label: 'Purchase IDs', icon: CreditCard },
];

const AdminApp = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [tab, setTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notificationsData.filter((n) => !n.read).length;

  const titles = {
    dashboard: 'Dashboard',
    students: 'Student Management',
    reports: 'Reports',
    purchase: 'Purchase IDs',
    settings: 'Settings',
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleNavigate = (view) => {
    setTab(view);
  };

  const renderTab = () => {
    switch (tab) {
      case 'dashboard':
        return <DashboardView onNavigate={handleNavigate} />;
      case 'students':
        return <StudentsView />;
      case 'reports':
        return <ReportsView />;
      case 'purchase':
        return <PurchaseView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView onNavigate={handleNavigate} />;
    }
  };

  // Show SignIn page if not authenticated
  if (!isAuthenticated) {
    return <SignIn onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex font-sans antialiased">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-60 flex flex-col bg-white border-r border-[rgba(109,40,217,0.12)] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[rgba(109,40,217,0.12)]">
          <ImageWithFallback 
            src={logo} 
            alt="WYN READY"
            className="w-9 h-9 object-contain"
            fallbackClassName="bg-purple-100 rounded-lg"
          />
          <div>
            <p className="font-extrabold text-[#7C3AED] text-sm tracking-wide leading-none">
              WYN READY
            </p>
            <p className="text-xs text-[#6D28D9] mt-0.5">Admin Portal</p>
          </div>
        </div>

        {/* College Info */}
        <div className="mx-3 mt-3 mb-1 bg-[#EDE9FE] rounded-xl px-3 py-2.5 border border-[rgba(109,40,217,0.12)]">
          <div className="flex items-center gap-2">
            <Building2 size={13} className="text-[#7C3AED] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#1E1B4B] truncate">MIT Pune</p>
              <p className="text-xs text-[#6D28D9] font-mono">CLGID-MIT-PUN-001</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-0.5 px-2 pt-3 overflow-y-auto">
          <p className="text-xs font-semibold text-[#6D28D9] uppercase tracking-widest px-3 mb-1">
            Menu
          </p>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                setTab(id);
                setSidebarOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 text-left w-full ${
                tab === id
                  ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-200'
                  : 'text-[#6D28D9] hover:bg-[#EDE9FE] hover:text-[#1E1B4B]'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="px-2 pb-3 flex flex-col gap-0.5 border-t border-[rgba(109,40,217,0.12)] pt-2">
          <button
            onClick={() => {
              setTab('settings');
              setSidebarOpen(false);
            }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors w-full text-left ${
              tab === 'settings'
                ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-200'
                : 'text-[#6D28D9] hover:bg-[#EDE9FE] hover:text-[#1E1B4B]'
            }`}
          >
            <Settings size={15} /> Settings
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#6D28D9] hover:bg-red-50 hover:text-red-600 transition-colors w-full text-left"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:pl-60 min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-[#F5F3FF]/80 backdrop-blur-md border-b border-[rgba(109,40,217,0.12)] px-4 sm:px-5 lg:px-7 py-3.5 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-[#6D28D9] hover:text-[#1E1B4B]"
          >
            <Menu size={21} />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-[#1E1B4B]">{titles[tab]}</h1>
          </div>

          <div className="flex items-center gap-2.5 relative">
            <div className="relative">
              <button
                onClick={() => setNotifOpen((p) => !p)}
                className="relative p-2 rounded-xl bg-white border border-[rgba(109,40,217,0.12)] text-[#6D28D9] hover:text-[#7C3AED] hover:border-[#7C3AED]/30 transition-colors"
              >
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#7C3AED] text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && <NotificationPanel onClose={() => setNotifOpen(false)} />}
            </div>
            <div className="w-8 h-8 rounded-xl bg-[#7C3AED] flex items-center justify-center text-white font-bold text-xs">
              A
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1 p-4 sm:p-5 lg:p-7 overflow-y-auto">{renderTab()}</main>
      </div>
    </div>
  );
};

export default AdminApp;