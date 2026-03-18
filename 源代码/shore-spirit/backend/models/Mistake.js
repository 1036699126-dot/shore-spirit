const mongoose = require('mongoose');

const mistakeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    questionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question',
        required: true
    },
    userAnswer: {
        type: String,
        required: true
    },
    wrongCount: {
        type: Number,
        default: 1
    },
    lastWrongAt: {
        type: Date,
        default: Date.now
    },
    isMastered: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

mistakeSchema.index({ userId: 1, questionId: 1 }, { unique: true });

module.exports = mongoose.model('Mistake', mistakeSchema);
