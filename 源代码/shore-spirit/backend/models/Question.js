const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['single', 'multiple', 'judge'],
        required: true
    },
    category: {
        type: String,
        enum: ['data_analysis', 'quantitative', 'judgment', 'language', 'common_sense'],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    options: [{
        label: String,
        content: String
    }],
    correctAnswer: {
        type: String,
        required: true
    },
    explanation: {
        type: String,
        default: ''
    },
    difficulty: {
        type: Number,
        min: 1,
        max: 5,
        default: 3
    },
    tags: [String],
    source: {
        type: String,
        default: ''
    },
    year: {
        type: Number,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Question', questionSchema);
