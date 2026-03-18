const User = require('../models/User');
const PracticeRecord = require('../models/PracticeRecord');

exports.getStats = async (req, res) => {
    try {
        const { userId } = req.query;
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: '用户不存在' });
        }
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const todayRecords = await PracticeRecord.findOne({
            userId,
            createdAt: { $gte: today }
        });
        
        const todayStatus = todayRecords ? '已打卡' : 
            (user.lastCheckIn && new Date(user.lastCheckIn) >= today ? '已打卡' : '待打卡');
        
        const shorePower = user.totalQuestions > 0 
            ? Math.round((user.correctCount / user.totalQuestions) * 100)
            : 0;
        
        res.json({
            success: true,
            stats: {
                totalQuestions: user.totalQuestions,
                correctCount: user.correctCount,
                wrongCount: user.totalQuestions - user.correctCount,
                accuracy: user.totalQuestions > 0 
                    ? Math.round((user.correctCount / user.totalQuestions) * 100)
                    : 0,
                streakDays: user.streakDays,
                todayStatus
            },
            shorePower
        });
    } catch (error) {
        console.error('获取统计数据失败:', error);
        res.status(500).json({ success: false, message: '获取统计数据失败' });
    }
};

exports.getModuleStats = async (req, res) => {
    try {
        const { userId } = req.query;
        
        const categoryMap = {
            'data_analysis': '资料分析',
            'quantitative': '数量关系',
            'judgment': '判断推理',
            'language': '言语理解',
            'common_sense': '常识判断'
        };
        
        const records = await PracticeRecord.find({ userId });
        
        const moduleStats = Object.keys(categoryMap).map(key => {
            const moduleRecords = records.filter(r => r.category === key);
            const total = moduleRecords.reduce((sum, r) => sum + r.totalCount, 0);
            const correct = moduleRecords.reduce((sum, r) => sum + r.correctCount, 0);
            
            return {
                name: categoryMap[key],
                key,
                total,
                correct,
                wrong: total - correct,
                accuracy: total > 0 ? Math.round((correct / total) * 100) : 0
            };
        });
        
        res.json({
            success: true,
            modules: moduleStats
        });
    } catch (error) {
        console.error('获取模块统计失败:', error);
        res.status(500).json({ success: false, message: '获取模块统计失败' });
    }
};

exports.updateExamInfo = async (req, res) => {
    try {
        const { userId, examType, examDate } = req.body;
        
        const user = await User.findByIdAndUpdate(
            userId,
            { examType, examDate },
            { new: true }
        );
        
        if (!user) {
            return res.status(404).json({ success: false, message: '用户不存在' });
        }
        
        res.json({
            success: true,
            message: '考试信息更新成功'
        });
    } catch (error) {
        console.error('更新考试信息失败:', error);
        res.status(500).json({ success: false, message: '更新考试信息失败' });
    }
};
