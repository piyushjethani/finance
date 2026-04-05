const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getMonthlyData,
  getCategoriesData,
  getAdminStats
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/stats', getDashboardStats);
router.get('/monthly', getMonthlyData);
router.get('/categories', getCategoriesData);
router.get('/admin', getAdminStats);

module.exports = router;
