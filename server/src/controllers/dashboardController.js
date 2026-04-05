const getDashboardStats = async (req, res, next) => {
  try {
    res.json({
      balance: 4850,
      totalIncome: 5000,
      totalExpense: 150,
      savingsRate: 97.00,
      recentTransactions: [
        { _id: '1', title: 'Salary', amount: 5000, type: 'income', date: new Date().toISOString() },
        { _id: '2', title: 'Groceries', amount: 150, type: 'expense', date: new Date().toISOString() }
      ]
    });
  } catch (error) {
    next(error);
  }
};

const getMonthlyData = async (req, res, next) => {
  try {
    res.json([
      { month: 'Jan', income: 4000, expense: 2000 },
      { month: 'Feb', income: 4500, expense: 2200 },
      { month: 'Mar', income: 5000, expense: 150 }
    ]);
  } catch (error) {
    next(error);
  }
};

const getCategoriesData = async (req, res, next) => {
  try {
    res.json([
      { name: 'Housing', value: 1200 },
      { name: 'Food', value: 150 },
      { name: 'Transport', value: 300 }
    ]);
  } catch (error) {
    next(error);
  }
};

const getAdminStats = async (req, res, next) => {
  try {
    res.json({
      totalUsers: 3,
      roles: { Admin: 1, Manager: 1, Viewer: 1 }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getMonthlyData,
  getCategoriesData,
  getAdminStats
};
