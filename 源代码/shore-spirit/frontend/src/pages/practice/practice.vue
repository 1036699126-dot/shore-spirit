<template>
    <view class="container">
        <view class="header">
            <text class="title">闯关模式</text>
            <text class="subtitle">选择你的挑战方式</text>
        </view>

        <view class="mode-list">
            <view class="mode-card card" @click="startSmart">
                <view class="mode-icon gradient-primary">🎯</view>
                <view class="mode-info">
                    <text class="mode-name">智能组卷</text>
                    <text class="mode-desc">AI根据你的薄弱点智能出题</text>
                </view>
                <text class="mode-arrow">›</text>
            </view>

            <view class="mode-card card" @click="startModule">
                <view class="mode-icon gradient-success">📚</view>
                <view class="mode-info">
                    <text class="mode-name">模块练习</text>
                    <text class="mode-desc">针对性训练各科目模块</text>
                </view>
                <text class="mode-arrow">›</text>
            </view>

            <view class="mode-card card" @click="startReal">
                <view class="mode-icon gradient-warning">📜</view>
                <view class="mode-info">
                    <text class="mode-name">真题模式</text>
                    <text class="mode-desc">历年真题实战演练</text>
                </view>
                <text class="mode-arrow">›</text>
            </view>

            <view class="mode-card card" @click="startMistake">
                <view class="mode-icon" style="background: linear-gradient(135deg, #EF4444 0%, #F87171 100%);">🔄</view>
                <view class="mode-info">
                    <text class="mode-name">翻车记录</text>
                    <text class="mode-desc">复习错题，避免再翻车</text>
                </view>
                <view class="mistake-badge" v-if="mistakeCount > 0">{{ mistakeCount }}</view>
                <text class="mode-arrow">›</text>
            </view>
        </view>

        <view class="module-section card" v-if="showModules">
            <view class="section-header">
                <text class="section-title">选择模块</text>
                <text class="close-btn" @click="showModules = false">✕</text>
            </view>
            <view class="module-grid">
                <view v-for="(module, index) in modules" :key="index" class="module-item" @click="selectModule(module)">
                    <view class="module-icon" :style="{ background: module.color }">{{ module.icon }}</view>
                    <text class="module-name">{{ module.name }}</text>
                    <text class="module-progress">{{ module.progress }}%</text>
                </view>
            </view>
        </view>

        <view class="quick-stats card">
            <view class="stat-item">
                <text class="stat-value">{{ todayCount }}</text>
                <text class="stat-label">今日做题</text>
            </view>
            <view class="stat-divider"></view>
            <view class="stat-item">
                <text class="stat-value">{{ weekCount }}</text>
                <text class="stat-label">本周做题</text>
            </view>
            <view class="stat-divider"></view>
            <view class="stat-item">
                <text class="stat-value">{{ totalCount }}</text>
                <text class="stat-label">总做题数</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            showModules: false,
            mistakeCount: 12,
            todayCount: 45,
            weekCount: 280,
            totalCount: 1250,
            modules: [
                { name: '资料分析', icon: '📊', color: '#6366F1', progress: 75, key: 'data_analysis' },
                { name: '数量关系', icon: '🔢', color: '#8B5CF6', progress: 68, key: 'quantitative' },
                { name: '判断推理', icon: '🧩', color: '#10B981', progress: 82, key: 'judgment' },
                { name: '言语理解', icon: '📝', color: '#F59E0B', progress: 78, key: 'language' },
                { name: '常识判断', icon: '🌍', color: '#EC4899', progress: 65, key: 'common_sense' },
                { name: '综合练习', icon: '🎯', color: '#6366F1', progress: 0, key: 'mixed' }
            ]
        };
    },
    methods: {
        startSmart() {
            uni.navigateTo({
                url: '/src/pages/question/question?mode=smart'
            });
        },
        startModule() {
            this.showModules = true;
        },
        startReal() {
            uni.navigateTo({
                url: '/src/pages/question/question?mode=real'
            });
        },
        startMistake() {
            uni.navigateTo({
                url: '/src/pages/mistakes/mistakes'
            });
        },
        selectModule(module) {
            uni.navigateTo({
                url: `/src/pages/question/question?mode=module&category=${module.key}`
            });
        }
    }
};
</script>

<style lang="scss" scoped>
.container {
    min-height: 100vh;
    background: var(--bg-primary);
    padding: 30rpx;
}

.header {
    margin-bottom: 40rpx;
    .title {
        font-size: 48rpx;
        font-weight: 700;
        color: var(--text-primary);
        display: block;
    }
    .subtitle {
        font-size: 28rpx;
        color: var(--text-secondary);
        margin-top: 8rpx;
        display: block;
    }
}

.mode-list {
    display: flex;
    flex-direction: column;
    gap: 24rpx;
    margin-bottom: 30rpx;
}

.mode-card {
    display: flex;
    align-items: center;
    padding: 30rpx;
    margin: 0;
    &:active {
        transform: scale(0.98);
    }
}

.mode-icon {
    width: 88rpx;
    height: 88rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 44rpx;
    margin-right: 24rpx;
    flex-shrink: 0;
}

.mode-info {
    flex: 1;
}

.mode-name {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
    display: block;
}

.mode-desc {
    font-size: 24rpx;
    color: var(--text-secondary);
    margin-top: 4rpx;
    display: block;
}

.mode-arrow {
    font-size: 40rpx;
    color: var(--text-tertiary);
    margin-left: 16rpx;
}

.mistake-badge {
    background: #EF4444;
    color: #FFFFFF;
    font-size: 22rpx;
    font-weight: 600;
    padding: 4rpx 16rpx;
    border-radius: 20rpx;
    margin-right: 16rpx;
}

.module-section {
    margin-bottom: 30rpx;
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;
}

.section-title {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
}

.close-btn {
    font-size: 32rpx;
    color: var(--text-tertiary);
    padding: 8rpx;
}

.module-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24rpx;
}

.module-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24rpx;
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    &:active {
        opacity: 0.8;
    }
}

.module-icon {
    width: 72rpx;
    height: 72rpx;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36rpx;
    margin-bottom: 12rpx;
}

.module-name {
    font-size: 24rpx;
    color: var(--text-primary);
    margin-bottom: 4rpx;
}

.module-progress {
    font-size: 20rpx;
    color: var(--text-secondary);
}

.quick-stats {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 30rpx;
}

.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.stat-value {
    font-size: 40rpx;
    font-weight: 700;
    color: var(--accent-primary);
}

.stat-label {
    font-size: 24rpx;
    color: var(--text-secondary);
    margin-top: 8rpx;
}

.stat-divider {
    width: 2rpx;
    height: 60rpx;
    background: var(--bg-tertiary);
}
</style>
