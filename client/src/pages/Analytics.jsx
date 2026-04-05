import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMonthlyData, getCategoriesData } from '../features/dashboard/dashboardSlice';

const Analytics = () => {
  const dispatch = useDispatch();
  const { monthlyData, categoriesData, isLoading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getMonthlyData(new Date().getFullYear()));
    dispatch(getCategoriesData());
  }, [dispatch]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-green"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Deep dive into your financial data.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl min-h-[400px]">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Cash Flow Overview</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">(Recharts Line Chart Placeholder)</p>
          <div className="mt-4 space-y-2">
            {monthlyData.slice(0, 5).map((data, i) => (
              <div key={i} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
                <span>{data.month}</span>
                <span className="text-green-500">+${data.income}</span>
                <span className="text-red-500">-${data.expense}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl min-h-[400px]">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense by Category</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">(Recharts Pie Chart Placeholder)</p>
          <div className="mt-4 space-y-4">
             {categoriesData.map((data, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1 text-gray-700 dark:text-gray-300">
                  <span>{data.name}</span>
                  <span className="font-semibold">${data.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-brand-green h-2 rounded-full" style={{ width: `${Math.min(100, (data.value / 1000) * 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
