import { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ThemeContext } from '../context/ThemeContext';
import { FiMoon, FiSun, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Settings = () => {
  const { user } = useSelector((state) => state.auth);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const [name, setName] = useState(user?.name || '');

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    toast.success('Profile updated! (Mock)');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your account and preferences.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800 pb-4">Profile Information</h3>
        
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Display Name</label>
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input
              type="email"
              className="input-field opacity-70 cursor-not-allowed"
              value={user?.email || ''}
              disabled
            />
            <p className="text-xs text-gray-500 mt-1">Email cannot be changed.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Role</label>
            <input
              type="text"
              className="input-field opacity-70 cursor-not-allowed text-brand-green font-semibold"
              value={user?.role || ''}
              disabled
            />
          </div>
          <button type="submit" className="btn btn-primary flex items-center gap-2">
            <FiSave /> Save Changes
          </button>
        </form>
      </div>

      <div className="glass-panel p-6 rounded-2xl space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800 pb-4">Preferences</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white">Appearance</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Toggle between light and dark mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-surface-card hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-white"
          >
            {isDark ? <FiSun /> : <FiMoon />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
