<template>
    <view class="container">
        <view class="header">
            <text class="back-btn" @click="goBack">‹</text>
            <text class="title">答题报告</text>
            <view class="placeholder"></view>
        </view>

        <view class="result-card card">
            <view class="result-circle">
                <view class="circle-inner">
                    <text class="score">{{ stats.accuracy }}</text>
                    <text class="score-label">正确率</text>
                </view>
            </view>
            <view class="result-stats">
                <view class="stat-item">
                    <text class="stat-num correct">{{ stats.correct }}</text>
                    <text class="stat-label">正确</text>
                </view>
                <view class="stat-item">
                    <text class="stat-num wrong">{{ stats.wrong }}</text>
                    <text class="stat-label">错误</text>
                </view>
                <view class="stat-item">
                    <text class="stat-num">{{ stats.duration }}</text>
                    <text class="stat-label">用时</text>
                </view>
            </view>
        </view>

        <view class="ai-feedback card">
            <view class="feedback-header">
                <view class="ai-avatar">🧚</view>
                <text class="feedback-title">AI精灵点评</text>
            </view>
            <text class="feedback-content">{{ aiFeedback }}</text>
        </view>

        <view class="detail-section card">
            <view class="section-title">答题详情</view>
            <view class="question-list">
                <view v-for="(q, index) in questions" :key="index" class="question-item" @click="viewQuestion(index)">
                    <view class="q-number">{{ index + 1 }}</view>
                    <view class="q-content">
                        <text class="q-text">{{ q.content.substring(0, 40) }}...</text>
                        <view class="q-tags">
                            <text class="q-tag" :class="q.isCorrect ? 'correct' : 'wrong'">{{ q.isCorrect ? '✓' : '✗' }}</text>
                            <text class="q-category">{{ getCategoryName(q.category) }}</text>
                        </view>
                    </view>
                    <text class="q-arrow">›</text>
                </view>
            </view>
        </view>

        <view class="action-btns">
            <view class="btn btn-secondary" @click="goToMistakes">
                <text>查看错题</text>
            </view>
            <view class="btn btn-primary" @click="continuePractice">
                <text>继续练习</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            stats: {
                total: 20,
                correct: 15,
                wrong: 5,
                accuracy: 75,
                duration: '25:30'
            },
            aiFeedback: '整体表现不错！正确率达到75%，已经超过了大部分考生。资料分析模块表现优秀，但数量关系还有待加强。建议重点复习错题，特别是行程问题和排列组合类题目。继续加油，上岸指日可待！',
            questions: [
                { content: '2023年广东省GDP比上年增长4.8%，其中第一产业增长4.4%...', isCorrect: true, category: 'data_analysis' },
                { content: '某企业2022年利润为100万元，2023年利润为120万元...', isCorrect: true, category: 'data_analysis' },
                { content: '甲、乙两人分别从A、B两地同时出发相向而行...', isCorrect: false, category: 'quantitative' },
                { content: '下列图形中，符合规律的是...', isCorrect: true, category: 'judgment' },
                { content: '这段文字的主旨是...', isCorrect: false, category: 'language' }
            ]
        };
    },
    methods: {
        goBack() {
            uni.switchTab({ url: '/src/pages/index/index' });
        },
        viewQuestion(index) {
            uni.showToast({ title: `查看第${index + 1}题`, icon: 'none' });
        },
        goToMistakes() {
            uni.navigateTo({ url: '/src/pages/mistakes/mistakes' });
        },
        continuePractice() {
            uni.switchTab({ url: '/src/pages/practice/practice' });
        },
        getCategoryName(cat) {
            const map = {
                'data_analysis': '资料分析',
                'quantitative': '数量关系',
                'judgment': '判断推理',
                'language': '言语理解',
                'common_sense': '常识判断'
            };
            return map[cat] || '其他';
        }
    }
};
</script>

<style lang="scss" scoped>
.container {
    min-height: 100vh;
    background: var(--bg-primary);
    padding-bottom: 40rpx;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx;
    background: var(--bg-secondary);
}

.back-btn {
    font-size: 48rpx;
    color: var(--text-primary);
    padding: 0 16rpx;
}

.title {
    font-size: 36rpx;
    font-weight: 600;
    color: var(--text-primary);
}

.placeholder {
    width: 80rpx;
}

.result-card {
    margin: 30rpx;
    padding: 40rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.result-circle {
    width: 240rpx;
    height: 240rpx;
    border-radius: 50%;
    background: conic-gradient(var(--accent-success) 0deg, var(--accent-success) v-bind(stats.accuracy * 3.6deg), var(--bg-tertiary) v-bind(stats.accuracy * 3.6deg));
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 40rpx;
}

.circle-inner {
    width: 200rpx;
    height: 200rpx;
    border-radius: 50%;
    background: var(--bg-secondary);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.score {
    font-size: 64rpx;
    font-weight: 700;
    color: var(--accent-primary);
}

.score-label {
    font-size: 26rpx;
    color: var(--text-secondary);
}

.result-stats {
    display: flex;
    gap: 60rpx;
}

.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.stat-num {
    font-size: 40rpx;
    font-weight: 700;
    color: var(--text-primary);
    &.correct {
        color: var(--accent-success);
    }
    &.wrong {
        color: var(--accent-danger);
    }
}

.stat-label {
    font-size: 24rpx;
    color: var(--text-secondary);
    margin-top: 8rpx;
}

.ai-feedback {
    margin: 0 30rpx 30rpx;
}

.feedback-header {
    display: flex;
    align-items: center;
    gap: 16rpx;
    margin-bottom: 20rpx;
}

.ai-avatar {
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
}

.feedback-title {
    font-size: 30rpx;
    font-weight: 600;
    color: var(--text-primary);
}

.feedback-content {
    font-size: 28rpx;
    color: var(--text-secondary);
    line-height: 1.6;
}

.detail-section {
    margin: 0 30rpx 30rpx;
}

.section-title {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 24rpx;
}

.question-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}

.question-item {
    display: flex;
    align-items: center;
    gap: 20rpx;
    padding: 20rpx;
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    &:active {
        opacity: 0.8;
    }
}

.q-number {
    width: 48rpx;
    height: 48rpx;
    border-radius: 50%;
    background: var(--bg-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24rpx;
    color: var(--text-primary);
    font-weight: 500;
    flex-shrink: 0;
}

.q-content {
    flex: 1;
    overflow: hidden;
}

.q-text {
    font-size: 26rpx;
    color: var(--text-primary);
    display: block;
    margin-bottom: 8rpx;
}

.q-tags {
    display: flex;
    gap: 12rpx;
}

.q-tag {
    font-size: 20rpx;
    padding: 4rpx 12rpx;
    border-radius: 8rpx;
    &.correct {
        background: rgba(16, 185, 129, 0.2);
        color: var(--accent-success);
    }
    &.wrong {
        background: rgba(239, 68, 68, 0.2);
        color: var(--accent-danger);
    }
}

.q-category {
    font-size: 20rpx;
    color: var(--text-tertiary);
    background: var(--bg-secondary);
    padding: 4rpx 12rpx;
    border-radius: 8rpx;
}

.q-arrow {
    font-size: 32rpx;
    color: var(--text-tertiary);
}

.action-btns {
    display: flex;
    gap: 24rpx;
    padding: 0 30rpx;
}

.btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 28rpx 0;
    border-radius: var(--radius-md);
    font-size: 30rpx;
    font-weight: 500;
    &:active {
        opacity: 0.8;
    }
}

.btn-secondary {
    background: var(--bg-secondary);
    color: var(--text-primary);
    box-shadow: var(--shadow-sm);
}

.btn-primary {
    background: var(--accent-primary);
    color: #FFFFFF;
}
</style>
