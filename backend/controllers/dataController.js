const Data = require('../models/Data');

// @desc    Get all data
// @route   GET /api/data
// @access  Private
const getData = async (req, res) => {
    try {
        const data = await Data.find({ user: req.user.id }).sort({ date: -1 });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new data point
// @route   POST /api/data
// @access  Private
const addData = async (req, res) => {
    const { date, revenue, expenses, sales, category } = req.body;

    try {
        const data = await Data.create({
            user: req.user.id,
            date,
            revenue,
            expenses,
            sales,
            category
        });
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get KPI Summary
// @route   GET /api/data/kpi
// @access  Private
const getKPIs = async (req, res) => {
    try {
        const data = await Data.find({ user: req.user.id });

        const totalRevenue = data.reduce((acc, item) => acc + item.revenue, 0);
        const totalExpenses = data.reduce((acc, item) => acc + item.expenses, 0);
        const totalSales = data.reduce((acc, item) => acc + item.sales, 0);
        const profit = totalRevenue - totalExpenses;

        res.json({
            totalRevenue,
            totalExpenses,
            totalSales,
            profit
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// @desc    Get analytics data (chart-ready)
// @route   GET /api/data/analytics
// @access  Private
const getAnalytics = async (req, res) => {
    try {
        const data = await Data.find({ user: req.user.id }).sort({ date: 1 });
        const chartData = data.map(item => ({
            date: item.date,
            revenue: item.revenue,
            expenses: item.expenses,
            sales: item.sales,
            category: item.category,
            profit: item.revenue - item.expenses,
        }));
        res.json(chartData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get monthly trend data
// @route   GET /api/data/trend
// @access  Private
const getTrend = async (req, res) => {
    try {
        const data = await Data.find({ user: req.user.id }).sort({ date: 1 });
        const monthMap = {};
        data.forEach(item => {
            const d = new Date(item.date);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            const label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
            if (!monthMap[key]) monthMap[key] = { name: label, revenue: 0, expenses: 0, sales: 0 };
            monthMap[key].revenue += item.revenue;
            monthMap[key].expenses += item.expenses;
            monthMap[key].sales += item.sales;
        });
        res.json(Object.values(monthMap));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getData,
    addData,
    getKPIs,
    getAnalytics,
    getTrend
};
