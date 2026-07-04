import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import { NotificationProvider } from './context/NotificationContext';
import Navbar from './components/Navbar';
import TaskBoard from './components/TaskBoard';
import UserProfile from './components/UserProfile';
import ToastContainer from './components/ToastContainer';

function WorkspaceApp() {
  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Workspace Analytics</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your daily engineering tasks, organize your workspace categories, and view active performance stats.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Main Task Dashboard Area */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <TaskBoard />
          </div>

          {/* User Profile / Team Sidebar */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <UserProfile />
          </div>
        </div>
      </main>

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <TaskProvider>
          <NotificationProvider>
            <WorkspaceApp />
          </NotificationProvider>
        </TaskProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
