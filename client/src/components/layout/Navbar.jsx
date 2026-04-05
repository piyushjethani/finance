import { useContext } from 'react';
import { useSelector } from 'react-redux';
import { FiMenu, FiMoon, FiSun, FiBell } from 'react-icons/fi';
import { ThemeContext } from '../../context/ThemeContext';

const Navbar = ({ toggleSidebar }) => {
  const { user } = useSelector((state) => state.auth);
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="sticky top-0 z-10 glass-panel h-16 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-surface-card rounded-lg"
        >
          <FiMenu size={24} />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-surface-card rounded-lg transition-colors"
          aria-label="Toggle Theme"
        >
          {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>
        
        <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-surface-card rounded-lg transition-colors relative">
          <FiBell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-green rounded-full"></span>
        </button>

        <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name}</span>
            <span className="text-xs font-medium text-brand-green">{user?.role}</span>
          </div>
          <img
            src={user?.avatar || 'https://ui-avatars.com/api/?name=User'}
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-brand-green p-0.5 object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
