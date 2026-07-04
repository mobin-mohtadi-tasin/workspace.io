import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useTasks } from '../context/TaskContext';
import { User, Mail, Shield, Award, Edit2, Check, X } from 'lucide-react';

export default function UserProfile() {
  const { user, isAuthenticated, updateUserProfile } = useAuth();
  const { addNotification } = useNotifications();
  const { allTasksRaw } = useTasks();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    avatarColor: ''
  });

  // Sync form state when user changes or editing is toggled
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        role: user.role,
        email: user.email,
        avatarColor: user.avatarColor
      });
    }
  }, [user, isEditing]);

  if (!isAuthenticated) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.role.trim() || !formData.email.trim()) {
      addNotification('All profile fields are required!', 'error');
      return;
    }
    updateUserProfile(formData);
    addNotification('Profile updated successfully!', 'success');
    setIsEditing(false);
  };

  const AVATAR_OPTIONS = [
    { name: 'Rose', class: 'from-pink-500 to-rose-500' },
    { name: 'Indigo', class: 'from-purple-500 to-indigo-500' },
    { name: 'Cyan', class: 'from-blue-500 to-cyan-500' },
    { name: 'Emerald', class: 'from-emerald-500 to-teal-500' },
    { name: 'Amber', class: 'from-amber-500 to-orange-500' }
  ];

  // User statistics based on tasks
  const totalUserTasks = allTasksRaw.length;
  const completedUserTasks = allTasksRaw.filter(t => t.completed).length;

  return (
    <div className="glass-card rounded-2xl overflow-hidden h-fit">
      {/* Cover Header */}
      <div className={`h-24 bg-gradient-to-r ${user.avatarColor} opacity-90`} />

      {/* Profile Body */}
      <div className="p-6 relative">
        {/* Avatar */}
        <div className="absolute -top-12 left-6">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${user.avatarColor} text-white flex items-center justify-center font-extrabold text-3xl shadow-lg border-4 border-white dark:border-slate-900`}>
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>

        {/* Edit Button */}
        <div className="flex justify-end mb-4">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              Edit Profile
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm shadow-emerald-600/10 transition-all cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Form or Info View */}
        {!isEditing ? (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-950 dark:text-white leading-tight">{user.name}</h2>
              <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 mt-1">{user.role}</p>
            </div>

            <div className="space-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-slate-400" />
                <span>Joined {user.joinedDate}</span>
              </div>
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-800/80 my-4" />

            {/* Performance Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Completed Tasks</p>
                <div className="flex items-center gap-1.5 mt-1 text-slate-800 dark:text-slate-200">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span className="text-base font-extrabold">{completedUserTasks} / {totalUserTasks}</span>
                </div>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contribution</p>
                <p className="text-base font-extrabold mt-1 text-slate-800 dark:text-slate-200">
                  {totalUserTasks ? Math.round((completedUserTasks / totalUserTasks) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="edit-name" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Full Name</label>
              <input
                id="edit-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="edit-role" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Job Role</label>
              <input
                id="edit-role"
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="edit-email" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Email Address</label>
              <input
                id="edit-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-slate-900 dark:text-white"
              />
            </div>

            {/* Avatar theme color selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Avatar Theme Color</span>
              <div className="flex gap-2.5">
                {AVATAR_OPTIONS.map((opt) => (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setFormData({ ...formData, avatarColor: opt.class })}
                    className={`w-7 h-7 rounded-lg bg-gradient-to-br ${opt.class} ring-offset-2 dark:ring-offset-slate-900 cursor-pointer transition-all ${
                      formData.avatarColor === opt.class ? 'ring-2 ring-indigo-500 scale-105 shadow-md' : 'opacity-70 hover:opacity-100'
                    }`}
                    title={opt.name}
                    aria-label={`Select avatar theme: ${opt.name}`}
                  />
                ))}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
