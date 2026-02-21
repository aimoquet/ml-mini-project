const express = require('express');
const router = express.Router();
const { predictRevenue, detectAnomalies, getForecast } = require('../controllers/mlController');
const { protect } = require('../middleware/authMiddleware');

router.post('/predict-revenue', protect, predictRevenue);
router.post('/detect-anomalies', protect, detectAnomalies);
router.get('/forecast', protect, getForecast);

module.exports = router;

