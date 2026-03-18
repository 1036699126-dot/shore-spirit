const axios = require('axios');
const User = require('../models/User');
const PracticeRecord = require('../models/PracticeRecord');
const Mistake = require('../models/Mistake');

const AI_API_URL = process.env.AI_API_URL || 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
const AI_API_KEY = process.env.AI_API_KEY;

const callAI = async (prompt, stream = false) => {
    try {
        const response = await axios.post(
            AI_API_URL,
            {
                model: 'qwen-turbo',
                input: {
                    messages: [
                        { role: 'system', content: '你是上岸精灵，一个专业的公务员考试辅导AI助手。你擅长分析学习数据，给出针对性的备考建议。语气要亲切、幽默，像朋友一样陪伴考生。' },
                        { role: 'user', content: prompt }
                    ]
                },
                parameters: {
                    result_format: 'message',
                    stream
                }
            },
            {
                headers: {
                    'Authorization': `Bearer ${AI_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        return response.data.output.choices[0].message.content;
    } catch (error) {
        console.error('AI调用失败:', error);
        return 'AI精灵暂时有点累，稍后再试哦~';
    }
};

exports.chat = async (req, res) => {
    try {
        const { message, context = [] } = req.body;
        
        const prompt = message;
        const reply = await callAI(prompt);
        
        res.json({
            success: true,
            reply
        });
    } catch (error) {
        console.error('AI对话失败:', error);
        res.status(500).json({ success: false, message: 'AI对话失败' });
    }
};

exports.analyzeQuestion = async (req, res) => {
    try {
        const { questionId, userAnswer } = req.body;
        
        const Question = require('../models/Question');
        const question = await Question.findById(questionId);
        
        if (!question) {
            return res.status(404).json({ success: false, message: '题目不存在' });
        }
        
        const prompt = `
请分析这道公务员考试题目的解题思路：

题目：${question.content}
选项：${question.options.map(o => `${o.label}. ${o.content}`).join('\n')}
正确答案：${question.correctAnswer}
用户答案：${userAnswer}

请提供：
1. 这道题考查的知识点
2. 解题思路和技巧
3. 为什么正确答案是${question.correctAnswer}
4. 如果用户答错了，分析可能的误区
`;
        
        const analysis = await callAI(prompt);
        
        res.json({
            success: true,
            analysis
        });
    } catch (error) {
        console.error('题目分析失败:', error);
        res.status(500).json({ success: false, message: '题目分析失败' });
    }
};

exports.getDiagnosis = async (req, res) => {
    try {
        const { userId } = req.query;
        
        const user = await User.findById(userId);
        const records = await PracticeRecord.find({ userId }).sort({ createdAt: -1 }).limit(10);
        const mistakes = await Mistake.find({ userId, isMastered: false }).sort({ wrongCount: -1 }).limit(10);
        
        const categoryNames = {
            'data_analysis': '资料分析',
            'quantitative': '数量关系',
            'judgment': '判断推理',
            'language': '言语理解',
            'common_sense': '常识判断'
        };
        
        const categoryStats = {};
        for (const record of records) {
            if (!categoryStats[record.category]) {
                categoryStats[record.category] = { total: 0, correct: 0 };
            }
            categoryStats[record.category].total += record.totalCount;
            categoryStats[record.category].correct += record.correctCount;
        }
        
        const weakModules = [];
        const strongModules = [];
        
        for (const [cat, stats] of Object.entries(categoryStats)) {
            const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
            if (accuracy < 60) {
                weakModules.push({ name: categoryNames[cat], accuracy });
            } else if (accuracy >= 80) {
                strongModules.push({ name: categoryNames[cat], accuracy });
            }
        }
        
        const prompt = `
基于以下学习数据，给出一段简短的学习诊断和建议（100字以内）：

总做题数：${user.totalQuestions}
正确率：${user.totalQuestions > 0 ? Math.round((user.correctCount / user.totalQuestions) * 100) : 0}%
薄弱模块：${weakModules.map(m => m.name).join('、') || '暂无'}
优势模块：${strongModules.map(m => m.name).join('、') || '暂无'}
连续打卡：${user.streakDays}天

语气要亲切幽默，像朋友一样鼓励考生。
`;
        
        const diagnosis = await callAI(prompt);
        
        res.json({
            success: true,
            diagnosis,
            weakModules,
            strongModules
        });
    } catch (error) {
        console.error('获取诊断失败:', error);
        res.status(500).json({ success: false, message: '获取诊断失败' });
    }
};
