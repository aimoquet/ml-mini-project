const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// @desc    Get Revenue Prediction
// @route   POST /api/ml/predict-revenue
// @access  Private
const predictRevenue = async (req, res) => {
    try {
        const response = await fetch(`${process.env.ML_SERVICE_URL}/predict/revenue`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body),
        });

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('ML Service Error:', error);
        res.status(500).json({ message: 'ML Service unavailable' });
    }
};

// @desc    Get Anomaly Detection
// @route   POST /api/ml/detect-anomalies
// @access  Private
const detectAnomalies = async (req, res) => {
    try {
        const response = await fetch(`${process.env.ML_SERVICE_URL}/detect/anomalies`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body),
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('ML Service Error:', error);
        res.status(500).json({ message: 'ML Service unavailable' });
    }
}

// @desc    Get 6-month revenue forecast
// @route   GET /api/ml/forecast
// @access  Private
const getForecast = async (req, res) => {
    try {
        const response = await fetch(`${process.env.ML_SERVICE_URL}/forecast/monthly`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('ML Service Error:', error);
        res.status(500).json({ message: 'ML Service unavailable' });
    }
};

module.exports = {
    predictRevenue,
    detectAnomalies,
    getForecast
};
