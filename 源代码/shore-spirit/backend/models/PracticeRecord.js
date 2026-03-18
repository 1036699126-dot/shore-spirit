const mongoose = require('mongoose');

const practiceRecordSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    mode: {
        type: String,
        enum: ['smart', 'module', 'real', 'mistake'],
        required: true
    },
    questions: [{
        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question'
        },
        userAnswer: String,
        isCorrect: Boolean,
        timeSpent: Number
    }],
    totalCount: {
        type: Number,
        default: 0
    },
    correctCount: {
        type: Number,
        default: 0
    },
    wrongCount: {
        type: Number,
        default: 0
    },
    accuracy: {
        type: Number,
        default: 0
    },
    duration: {
        type: Number,
        default: 0
    },
    category: {
        type: String,
        default: ''
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('PracticeRecord', practiceRecordSchema);
