let transactions = [
  { _id: '1', title: 'Salary', amount: 5000, type: 'income', category: 'Salary', date: new Date().toISOString(), status: 'completed' },
  { _id: '2', title: 'Groceries', amount: 150, type: 'expense', category: 'Food', date: new Date().toISOString(), status: 'completed' }
];

const getTransactions = async (req, res, next) => {
  try {
    res.json({
      transactions,
      page: 1,
      pages: 1,
      total: transactions.length
    });
  } catch (error) {
    next(error);
  }
};

const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, status } = req.body;
    const newTx = {
      _id: Date.now().toString(),
      title, amount, type, category, date: date || new Date().toISOString(), status
    };
    transactions.unshift(newTx);
    res.status(201).json(newTx);
  } catch (error) {
    next(error);
  }
};

const getTransactionById = async (req, res, next) => {
  try {
    const transaction = transactions.find(t => t._id === req.params.id);
    if (!transaction) throw new Error('Transaction not found');
    res.json(transaction);
  } catch (error) {
    next(error);
  }
};

const updateTransaction = async (req, res, next) => {
  try {
    const index = transactions.findIndex(t => t._id === req.params.id);
    if (index === -1) throw new Error('Transaction not found');
    transactions[index] = { ...transactions[index], ...req.body };
    res.json(transactions[index]);
  } catch (error) {
    next(error);
  }
};

const deleteTransaction = async (req, res, next) => {
  try {
    transactions = transactions.filter(t => t._id !== req.params.id);
    res.json({ message: 'Transaction removed' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  getTransactionById,
  updateTransaction,
  deleteTransaction
};
