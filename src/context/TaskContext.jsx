import React, { createContext, useContext, useState } from 'react';

const TaskContext = createContext();

const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Design workspace dashboard wireframe',
    category: 'Design',
    priority: 'high',
    completed: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString() // 3 days ago
  },
  {
    id: 'task-2',
    title: 'Configure Tailwind CSS v4 pipeline',
    category: 'Engineering',
    priority: 'high',
    completed: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString() // 2 days ago
  },
  {
    id: 'task-3',
    title: 'Implement global state with Context API',
    category: 'Engineering',
    priority: 'high',
    completed: false,
    createdAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
  },
  {
    id: 'task-4',
    title: 'Refine micro-animations and hover effects',
    category: 'Design',
    priority: 'medium',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-5',
    title: 'Draft deployment and verification walkthrough',
    category: 'Operations',
    priority: 'low',
    completed: false,
    createdAt: new Date().toISOString()
  }
];

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const addTask = (title, category, priority) => {
    const newTask = {
      id: `task-${Math.random().toString(36).substring(2, 9)}`,
      title,
      category: category || 'Engineering',
      priority: priority || 'medium',
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTaskCompletion = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const clearCompletedTasks = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  // Derived state (Statistics)
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
    highPriority: tasks.filter((t) => t.priority === 'high' && !t.completed).length,
    completionRate: tasks.length ? Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100) : 0
  };

  // Categories list
  const categories = ['All', ...new Set(tasks.map((t) => t.category))];

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPriority && matchesSearch;
  });

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        allTasksRaw: tasks,
        categoryFilter,
        setCategoryFilter,
        priorityFilter,
        setPriorityFilter,
        searchQuery,
        setSearchQuery,
        addTask,
        deleteTask,
        toggleTaskCompletion,
        clearCompletedTasks,
        stats,
        categories
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
