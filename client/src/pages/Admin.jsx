import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAdminStats } from '../features/dashboard/dashboardSlice';
import { FiUsers, FiShield, FiUserCheck, FiUserX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Admin = () => {
  const dispatch = useDispatch();
  const { adminStats, isLoading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getAdminStats());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white">Admin Panel</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage users and system settings.</p>
      </div>

      {isLoading ? (
         <div className="flex justify-center items-center h-40"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-green"></div></div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-6 rounded-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Users</p>
                  <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">{adminStats?.totalUsers || 0}</h3>
                </div>
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  <FiUsers size={24} />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel p-6 rounded-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Admins</p>
                  <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">{adminStats?.roles?.Admin || 0}</h3>
                </div>
                <div className="p-3 rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                  <FiShield size={24} />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel p-6 rounded-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Managers</p>
                  <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">{adminStats?.roles?.Manager || 0}</h3>
                </div>
                <div className="p-3 rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                  <FiUserCheck size={24} />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-panel p-6 rounded-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Viewers</p>
                  <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">{adminStats?.roles?.Viewer || 0}</h3>
                </div>
                <div className="p-3 rounded-xl bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  <FiUserX size={24} />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="glass-panel rounded-2xl mt-8 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">User Management</h3>
            </div>
            <div className="p-8 flex justify-center text-gray-500">
              User table component placeholder (Requires fetching GET /api/auth/users)
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Admin;
