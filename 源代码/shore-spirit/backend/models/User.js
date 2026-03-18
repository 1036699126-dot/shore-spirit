const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    openid: {
        type: String,
        required: true,
        unique: true
    },
    nickname: {
        type: String,
        default: ''
    },
    avatarUrl: {
        type: String,
        default: ''
    },
    examType: {
        type: String,
        enum: ['guangdong_civil', 'guangdong_institution', 'national_civil'],
        default: null
    },
    examDate: {
        type: Date,
        default: null
    },
    streakDays: {
        type: Number,
        default: 0
    },
    lastCheckIn: {
        type: Date,
        default: null
    },
    totalQuestions: {
        type: Number,
        default: 0
    },
    correctCount: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

userSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('User', userSchema);
