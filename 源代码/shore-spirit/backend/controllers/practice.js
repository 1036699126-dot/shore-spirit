const Question = require('../models/Question');
const PracticeRecord = require('../models/PracticeRecord');
const Mistake = require('../models/Mistake');
const User = require('../models/User');

exports.getSmartQuestions = async (req, res) => {
    try {
        const { userId, count = 10 } = req.body;
        
        const mistakes = await Mistake.find({ userId, isMastered: false })
            .sort({ wrongCount: -1 })
            .limit(3);
        
        const mistakeIds = mistakes.map(m => m.questionId);
        
        const weakModule = await getWeakModule(userId);
        
        const questions = await Question.aggregate([
            {
                $match: {
                    _id: { $nin: mistakeIds },
                    category: weakModule
                }
            },
            { $sample: { size: count - mistakeIds.length } }
        ]);
        
        const allQuestions = [...mistakes.map(m => ({ _id: m.questionId })), ...questions];
        const fullQuestions = await Question.find({ _id: { $in: allQuestions.map(q => q._id) } });
        
        res.json({
            success: true,
            questions: fullQuestions.map(q => ({
                id: q._id,
                type: q.type,
                category: q.category,
                content: q.content,
                options: q.options,
                difficulty: q.difficulty
            }))
        });
    } catch (error) {
        console.error('获取智能组卷失败:', error);
        res.status(500).json({ success: false, message: '获取题目失败' });
    }
};

exports.getModuleQuestions = async (req, res) => {
    try {
        const { category, count = 10 } = req.body;
        
        const questions = await Question.aggregate([
            { $match: { category } },
            { $sample: { size: count } }
        ]);
        
        res.json({
            success: true,
            questions: questions.map(q => ({
                id: q._id,
                type: q.type,
                category: q.category,
                content: q.content,
                options: q.options,
                difficulty: q.difficulty
            }))
        });
    } catch (error) {
        console.error('获取模块题目失败:', error);
        res.status(500).json({ success: false, message: '获取题目失败' });
    }
};

exports.getRealQuestions = async (req, res) => {
    try {
        const { year, count = 20 } = req.body;
        
        const questions = await Question.find({ year })
            .limit(count)
            .sort({ category: 1 });
        
        res.json({
            success: true,
            questions: questions.map(q => ({
                id: q._id,
                type: q.type,
                category: q.category,
                content: q.content,
                options: q.options,
                difficulty: q.difficulty
            }))
        });
    } catch (error) {
        console.error('获取真题失败:', error);
        res.status(500).json({ success: false, message: '获取真题失败' });
    }
};

exports.getMistakeQuestions = async (req, res) => {
    try {
        const { userId, count = 10 } = req.body;
        
        const mistakes = await Mistake.find({ userId, isMastered: false })
            .sort({ wrongCount: -1, lastWrongAt: -1 })
            .limit(count)
            .populate('questionId');
        
        res.json({
            success: true,
            questions: mistakes.map(m => ({
                id: m.questionId._id,
                type: m.questionId.type,
                category: m.questionId.category,
                content: m.questionId.content,
                options: m.questionId.options,
                difficulty: m.questionId.difficulty,
                wrongCount: m.wrongCount
            }))
        });
    } catch (error) {
        console.error('获取错题失败:', error);
        res.status(500).json({ success: false, message: '获取错题失败' });
    }
};

exports.submitPaper = async (req, res) => {
    try {
        const { userId, mode, answers, duration, category } = req.body;
        
        const questionIds = Object.keys(answers);
        const questions = await Question.find({ _id: { $in: questionIds } });
        
        let correctCount = 0;
        let wrongCount = 0;
        const questionResults = [];
        
        for (const question of questions) {
            const userAnswer = answers[question._id.toString()];
            const isCorrect = userAnswer === question.correctAnswer;
            
            if (isCorrect) {
                correctCount++;
            } else {
                wrongCount++;
                await updateMistake(userId, question._id, userAnswer);
            }
            
            questionResults.push({
                questionId: question._id,
                userAnswer,
                isCorrect
            });
        }
        
        const record = new PracticeRecord({
            userId,
            mode,
            questions: questionResults,
            totalCount: questionIds.length,
            correctCount,
            wrongCount,
            accuracy: Math.round((correctCount / questionIds.length) * 100),
            duration,
            category
        });
        
        await record.save();
        
        await User.findByIdAndUpdate(userId, {
            $inc: {
                totalQuestions: questionIds.length,
                correctCount: correctCount
            }
        });
        
        res.json({
            success: true,
            reportId: record._id,
            stats: {
                total: questionIds.length,
                correct: correctCount,
                wrong: wrongCount,
                accuracy: Math.round((correctCount / questionIds.length) * 100),
                duration
            }
        });
    } catch (error) {
        console.error('提交试卷失败:', error);
        res.status(500).json({ success: false, message: '提交试卷失败' });
    }
};

exports.getReport = async (req, res) => {
    try {
        const { id } = req.params;
        
        const record = await PracticeRecord.findById(id)
            .populate('questions.questionId');
        
        if (!record) {
            return res.status(404).json({ success: false, message: '报告不存在' });
        }
        
        res.json({
            success: true,
            report: {
                id: record._id,
                mode: record.mode,
                stats: {
                    total: record.totalCount,
                    correct: record.correctCount,
                    wrong: record.wrongCount,
                    accuracy: record.accuracy,
                    duration: record.duration
                },
                questions: record.questions.map(q => ({
                    id: q.questionId._id,
                    content: q.questionId.content,
                    options: q.questionId.options,
                    correctAnswer: q.questionId.correctAnswer,
                    userAnswer: q.userAnswer,
                    isCorrect: q.isCorrect,
                    explanation: q.questionId.explanation
                })),
                createdAt: record.createdAt
            }
        });
    } catch (error) {
        console.error('获取报告失败:', error);
        res.status(500).json({ success: false, message: '获取报告失败' });
    }
};

async function getWeakModule(userId) {
    const records = await PracticeRecord.find({ userId });
    const categoryStats = {};
    
    for (const record of records) {
        if (!categoryStats[record.category]) {
            categoryStats[record.category] = { total: 0, correct: 0 };
        }
        categoryStats[record.category].total += record.totalCount;
        categoryStats[record.category].correct += record.correctCount;
    }
    
    let weakModule = 'data_analysis';
    let minAccuracy = 100;
    
    for (const [category, stats] of Object.entries(categoryStats)) {
        const accuracy = stats.total > 0 ? (stats.correct / stats.total) : 0;
        if (accuracy < minAccuracy) {
            minAccuracy = accuracy;
            weakModule = category;
        }
    }
    
    return weakModule;
}

async function updateMistake(userId, questionId, userAnswer) {
    const mistake = await Mistake.findOne({ userId, questionId });
    
    if (mistake) {
        mistake.wrongCount += 1;
        mistake.lastWrongAt = new Date();
        mistake.userAnswer = userAnswer;
        mistake.isMastered = false;
        await mistake.save();
    } else {
        await Mistake.create({
            userId,
            questionId,
            userAnswer,
            wrongCount: 1
        });
    }
}
