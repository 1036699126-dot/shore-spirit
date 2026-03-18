const User = require('../models/User');

const generateToken = (openid) => {
    return Buffer.from(openid + Date.now()).toString('base64');
};

exports.login = async (req, res) => {
    try {
        const { code } = req.body;
        
        const mockOpenid = `user_${code}_${Date.now()}`;
        
        let user = await User.findOne({ openid: mockOpenid });
        
        if (!user) {
            user = new User({
                openid: mockOpenid,
                nickname: '考生' + Math.floor(Math.random() * 10000)
            });
            await user.save();
        }
        
        const token = generateToken(mockOpenid);
        
        res.json({
            success: true,
            token,
            userInfo: {
                id: user._id,
                nickname: user.nickname,
                avatarUrl: user.avatarUrl,
                examType: user.examType,
                examDate: user.examDate,
                streakDays: user.streakDays
            }
        });
    } catch (error) {
        console.error('登录失败:', error);
        res.status(500).json({ success: false, message: '登录失败' });
    }
};

exports.getUserInfo = async (req, res) => {
    try {
        const { userId } = req.query;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({ success: false, message: '用户不存在' });
        }
        
        res.json({
            success: true,
            userInfo: {
                id: user._id,
                nickname: user.nickname,
                avatarUrl: user.avatarUrl,
                examType: user.examType,
                examDate: user.examDate,
                streakDays: user.streakDays,
                totalQuestions: user.totalQuestions,
                correctCount: user.correctCount
            }
        });
    } catch (error) {
        console.error('获取用户信息失败:', error);
        res.status(500).json({ success: false, message: '获取用户信息失败' });
    }
};

exports.updateUserInfo = async (req, res) => {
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
            userInfo: {
                examType: user.examType,
                examDate: user.examDate
            }
        });
    } catch (error) {
        console.error('更新用户信息失败:', error);
        res.status(500).json({ success: false, message: '更新失败' });
    }
};
