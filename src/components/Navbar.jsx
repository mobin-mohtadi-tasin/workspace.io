import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { useTasks } from '../context/TaskContext';
import { Sun, Moon, LogOut, LogIn, Bell, CheckSquare } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const { addNotification } = useNotifications();
  const { stats } = useTasks();

  const handleThemeToggle = () => {
    toggleTheme();
    const newTheme = theme === 'light' ? 'dark' : 'light';
    addNotification(`Theme switched to ${newTheme} mode!`, 'info');
  };

  const handleLogout = () => {
    logout();
    addNotification('Logged out successfully.', 'info');
  };

  const handleLogin = () => {
    login('Alex Mercer', 'Senior Product Designer', 'alex.mercer@workspace.io');
    addNotification('Welcome back, Alex!', 'success');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/20 dark:border-slate-900/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Workspace.io
            </h1>
            <span className="text-[10px] font-semibold tracking-wider text-indigo-500 dark:text-indigo-400 uppercase">
              Context API Hub
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Notification Indicator */}
          {isAuthenticated && (
            <div className="relative group">
              <button 
                onClick={() => addNotification(`You have ${stats.pending} pending tasks left to complete!`, 'info')}
                className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all relative"
                aria-label="Pending actions"
              >
                <Bell className="w-5 h-5" />
                {stats.pending > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
                )}
              </button>
            </div>
          )}

          {/* Theme Toggle */}
          <button
            onClick={handleThemeToggle}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* User Section */}
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {/* User Avatar */}
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold text-slate-950 dark:text-white leading-none">{user.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">{user.role}</p>
              </div>
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${user.avatarColor} text-white flex items-center justify-center font-bold text-sm shadow-inner`}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
