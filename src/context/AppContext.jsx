import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user] = useState({
    name: 'Om Darade',
    email: 'om.darade@gmail.com',
    role: 'Full Stack Developer',
    avatar: 'OD',
    level: 'Intermediate',
    streak: 14,
    totalInterviews: 47,
    avgScore: 82,
  });
  const [notifications, setNotifications] = useState(3);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode,
      sidebarOpen, toggleSidebar,
      user, notifications, setNotifications,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
