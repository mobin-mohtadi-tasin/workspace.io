import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Plus, Trash2, CheckCircle2, Circle, AlertCircle, Calendar, ShieldAlert, Layers, TrendingUp, Clock } from 'lucide-react';

export default function TaskBoard() {
  const { isAuthenticated } = useAuth();
  const { addNotification } = useNotifications();
  const {
    tasks,
    stats,
    categories,
    categoryFilter,
    setCategoryFilter,
    priorityFilter,
    setPriorityFilter,
    searchQuery,
    setSearchQuery,
    addTask,
    deleteTask,
    toggleTaskCompletion
  } = useTasks();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Engineering');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      addNotification('Task title cannot be empty!', 'error');
      return;
    }
    const created = addTask(title, category, priority);
    addNotification(`Task "${created.title.substring(0, 20)}..." created!`, 'success');
    setTitle('');
  };

  const handleToggle = (id, taskTitle, currentlyCompleted) => {
    toggleTaskCompletion(id);
    const action = currentlyCompleted ? 'reopened' : 'completed';
    addNotification(`Task "${taskTitle.substring(0, 20)}..." ${action}!`, currentlyCompleted ? 'info' : 'success');
  };

  const handleDelete = (id, taskTitle) => {
    deleteTask(id);
    addNotification(`Task "${taskTitle.substring(0, 20)}..." deleted.`, 'warning');
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl">
        <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-2xl flex items-center justify-center mb-4 border border-amber-200/50 dark:border-amber-900/20">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Access Restricted</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6 text-sm">
          Please sign in using the top-right header button to view your dashboard, tasks, and analytics.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Tasks */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Tasks</p>
            <p className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{stats.total}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        {/* Completion Rate */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Completion Rate</p>
            <p className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{stats.completionRate}%</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Active Tasks */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Pending</p>
            <p className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{stats.pending}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-md shadow-pink-500/20">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* High Priority Alerts */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">High Pending</p>
            <p className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{stats.highPriority}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Create Task Form */}
        <div className="glass-card p-6 rounded-2xl h-fit">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Create New Task</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="task-title" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Task Description</label>
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Implement Context AuthProvider"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 outline-none text-slate-900 dark:text-white transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="task-category" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Category</label>
                <select
                  id="task-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 outline-none text-slate-900 dark:text-white transition-all"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Operations">Operations</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              <div>
                <label htmlFor="task-priority" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Priority</label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 outline-none text-slate-900 dark:text-white transition-all"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 cursor-pointer flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </button>
          </form>
        </div>

        {/* Right Side: Filters and Task List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters Bar */}
          <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks..."
                className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 outline-none text-slate-900 dark:text-white transition-all"
              />
            </div>

            {/* Select Filters */}
            <div className="flex items-center gap-2">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-slate-800 dark:text-slate-300"
              >
                <option value="All">All Categories</option>
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-slate-800 dark:text-slate-300"
              >
                <option value="All">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          {/* Task List container */}
          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {tasks.length === 0 ? (
              <div className="text-center py-16 glass-card rounded-2xl">
                <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">No tasks match your search filters.</p>
              </div>
            ) : (
              tasks.map((task) => {
                // Priority badges colors
                let priorityColor = 'bg-slate-50 text-slate-600 dark:bg-slate-950 dark:text-slate-400 border border-slate-200 dark:border-slate-800';
                if (task.priority === 'high') {
                  priorityColor = 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450 border border-rose-100 dark:border-rose-900/30';
                } else if (task.priority === 'medium') {
                  priorityColor = 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450 border border-amber-100 dark:border-amber-900/30';
                } else if (task.priority === 'low') {
                  priorityColor = 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-450 border border-blue-100 dark:border-blue-900/30';
                }

                return (
                  <div
                    key={task.id}
                    className={`flex items-center justify-between p-4 glass-card glass-card-hover rounded-2xl ${
                      task.completed ? 'opacity-60' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3.5 flex-1 min-w-0 mr-4">
                      {/* Completion check trigger */}
                      <button
                        onClick={() => handleToggle(task.id, task.title, task.completed)}
                        className="text-indigo-500 dark:text-indigo-400 hover:scale-105 transition-transform"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5.5 h-5.5 fill-indigo-50 dark:fill-indigo-950" />
                        ) : (
                          <Circle className="w-5.5 h-5.5" />
                        )}
                      </button>

                      {/* Info and Title */}
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold text-slate-800 dark:text-slate-300 truncate ${task.completed ? 'line-through' : ''}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 dark:text-slate-500 px-2 py-0.5 rounded-md uppercase">
                            {task.category}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${priorityColor}`}>
                            {task.priority}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] font-medium text-slate-400">
                            <Calendar className="w-3 h-3" />
                            {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Delete Trigger */}
                    <button
                      onClick={() => handleDelete(task.id, task.title)}
                      className="p-2 text-slate-400 hover:text-rose-500 dark:hover:text-rose-450 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
