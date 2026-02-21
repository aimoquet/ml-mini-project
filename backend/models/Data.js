const mongoose = require('mongoose');

const DataSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    date: {
        type: Date,
        required: true,
        default: Date.now
    },
    revenue: {
        type: Number,
        required: true
    },
    expenses: {
        type: Number,
        required: true
    },
    sales: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Data', DataSchema);
