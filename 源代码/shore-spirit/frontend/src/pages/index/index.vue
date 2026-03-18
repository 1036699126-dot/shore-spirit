<template>
    <view class="container">
        <view class="header gradient-primary">
            <view class="header-content">
                <view class="days-box">
                    <text class="days-num">{{ daysToExam || 45 }}</text>
                    <text class="days-label">距离开始</text>
                </view>
                <view class="status-box">
                    <view class="status-tag" :class="todayStatus.class">
                        <text class="status-icon">{{ todayStatus.icon }}</text>
                        <text class="status-text">{{ todayStatus.text }}</text>
                    </view>
                    <view class="streak-box">
                        <text class="streak-icon">🔥</text>
                        <text class="streak-text">打卡热度 {{ stats.streakDays || 0 }} 天</text>
                    </view>
                </view>
            </view>
        </view>

        <view class="ai-panel card">
            <view class="ai-header">
                <view class="ai-avatar">
                    <text class="ai-icon">🧚</text>
                </view>
                <view class="ai-info">
                    <text class="ai-name">上岸精灵</text>
                    <text class="ai-desc">{{ aiTip }}</text>
                </view>
            </view>

            <view class="diagnosis-section">
                <view class="section-title">
                    <text class="title-icon">🔍</text>
                    <text>智能诊断</text>
                </view>
                <view class="diagnosis-content">
                    <text class="diagnosis-text">{{ diagnosis || '正在分析你的学习数据...' }}</text>
                </view>
            </view>

            <view class="power-section">
                <view class="section-title">
                    <text class="title-icon">💪</text>
                    <text>上岸实力值</text>
                </view>
                <view class="power-bar">
                    <view class="power-progress" :style="{ width: shorePower + '%' }"></view>
                </view>
                <view class="power-value">{{ shorePower || 0 }}%</view>
            </view>

            <view class="stats-section">
                <view class="section-title">
                    <text class="title-icon">📊</text>
                    <text>刷题统计</text>
                </view>
                <view class="module-stats">
                    <view v-for="(module, index) in moduleStats" :key="index" class="stat-item">
                        <view class="stat-info">
                            <text class="stat-name">{{ module.name }}</text>
                            <view class="stat-detail">
                                <text class="stat-correct">✓ {{ module.correct }}</text>
                                <text class="stat-wrong">✗ {{ module.wrong }}</text>
                            </view>
                        </view>
                        <view class="stat-bar">
                            <view class="stat-progress" :style="{ width: module.accuracy + '%', background: getProgressColor(module.accuracy) }"></view>
                        </view>
                        <text class="stat-accuracy">{{ module.accuracy }}%</text>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex';

export default {
    data() {
        return {
            aiTip: '今天也要加油鸭！资料分析还有提升空间~',
            diagnosis: '近期资料分析正确率偏低，建议多练习增长率计算题型。数量关系进步明显，继续保持！',
            moduleStats: [
                { name: '资料分析', correct: 45, wrong: 15, accuracy: 75 },
                { name: '数量关系', correct: 38, wrong: 12, accuracy: 76 },
                { name: '判断推理', correct: 52, wrong: 8, accuracy: 87 },
                { name: '言语理解', correct: 48, wrong: 12, accuracy: 80 }
            ]
        };
    },
    computed: {
        ...mapState('user', ['examType', 'examDate']),
        ...mapState('exam', ['stats', 'shorePower']),
        ...mapGetters('user', ['daysToExam']),
        todayStatus() {
            const statusMap = {
                '已打卡': { text: '今日已打卡，真棒！', icon: '✨', class: 'success' },
                '待打卡': { text: '今天还没打卡哦~', icon: '😴', class: 'warning' },
                '未开始': { text: '开始你的上岸之旅吧', icon: '🚀', class: 'info' }
            };
            return statusMap[this.stats.todayStatus] || statusMap['未开始'];
        }
    },
    onLoad() {
        this.init();
    },
    methods: {
        ...mapActions('exam', ['fetchStats']),
        async init() {
            await this.fetchStats();
        },
        getProgressColor(accuracy) {
            if (accuracy >= 80) return '#10B981';
            if (accuracy >= 60) return '#F59E0B';
            return '#EF4444';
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
    padding: 60rpx 30rpx 80rpx;
    border-radius: 0 0 40rpx 40rpx;
}

.header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.days-box {
    display: flex;
    flex-direction: column;
}

.days-num {
    font-size: 72rpx;
    font-weight: 700;
    color: #FFFFFF;
    line-height: 1;
}

.days-label {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 8rpx;
}

.status-box {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 16rpx;
}

.status-tag {
    display: flex;
    align-items: center;
    gap: 8rpx;
    padding: 12rpx 24rpx;
    border-radius: 30rpx;
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
}

.status-tag.success {
    background: rgba(16, 185, 129, 0.3);
}

.status-tag.warning {
    background: rgba(245, 158, 11, 0.3);
}

.status-icon {
    font-size: 28rpx;
}

.status-text {
    font-size: 24rpx;
    color: #FFFFFF;
    font-weight: 500;
}

.streak-box {
    display: flex;
    align-items: center;
    gap: 8rpx;
}

.streak-icon {
    font-size: 32rpx;
}

.streak-text {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.9);
}

.ai-panel {
    margin: -40rpx 30rpx 30rpx;
    position: relative;
    z-index: 1;
}

.ai-header {
    display: flex;
    align-items: center;
    gap: 20rpx;
    margin-bottom: 30rpx;
}

.ai-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
}

.ai-icon {
    font-size: 40rpx;
}

.ai-info {
    flex: 1;
}

.ai-name {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
    display: block;
}

.ai-desc {
    font-size: 24rpx;
    color: var(--text-secondary);
    margin-top: 4rpx;
    display: block;
}

.section-title {
    display: flex;
    align-items: center;
    gap: 12rpx;
    font-size: 28rpx;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 20rpx;
}

.title-icon {
    font-size: 32rpx;
}

.diagnosis-section {
    margin-bottom: 30rpx;
}

.diagnosis-content {
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    padding: 24rpx;
}

.diagnosis-text {
    font-size: 26rpx;
    color: var(--text-secondary);
    line-height: 1.6;
}

.power-section {
    margin-bottom: 30rpx;
}

.power-bar {
    height: 16rpx;
    background: var(--bg-tertiary);
    border-radius: 8rpx;
    overflow: hidden;
    margin-bottom: 12rpx;
}

.power-progress {
    height: 100%;
    background: linear-gradient(90deg, #6366F1 0%, #8B5CF6 100%);
    border-radius: 8rpx;
    transition: width 0.5s ease;
}

.power-value {
    font-size: 36rpx;
    font-weight: 700;
    color: var(--accent-primary);
    text-align: right;
}

.stats-section {
    .module-stats {
        display: flex;
        flex-direction: column;
        gap: 20rpx;
    }
}

.stat-item {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

.stat-info {
    flex: 0 0 200rpx;
}

.stat-name {
    font-size: 26rpx;
    color: var(--text-primary);
    font-weight: 500;
    display: block;
}

.stat-detail {
    display: flex;
    gap: 16rpx;
    margin-top: 4rpx;
}

.stat-correct {
    font-size: 22rpx;
    color: var(--accent-success);
}

.stat-wrong {
    font-size: 22rpx;
    color: var(--accent-danger);
}

.stat-bar {
    flex: 1;
    height: 12rpx;
    background: var(--bg-tertiary);
    border-radius: 6rpx;
    overflow: hidden;
}

.stat-progress {
    height: 100%;
    border-radius: 6rpx;
    transition: width 0.3s ease;
}

.stat-accuracy {
    flex: 0 0 80rpx;
    font-size: 24rpx;
    color: var(--text-secondary);
    text-align: right;
}
</style>
