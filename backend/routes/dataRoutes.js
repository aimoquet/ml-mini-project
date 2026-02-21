const express = require('express');
const router = express.Router();
const { getData, addData, getKPIs, getAnalytics, getTrend } = require('../controllers/dataController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getData).post(protect, addData);
router.route('/kpi').get(protect, getKPIs);
router.route('/analytics').get(protect, getAnalytics);
router.route('/trend').get(protect, getTrend);

module.exports = router;
