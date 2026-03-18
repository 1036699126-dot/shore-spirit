<template>
    <view class="container">
        <view class="header">
            <text class="back-btn" @click="goBack">‹</text>
            <text class="title">翻车记录</text>
            <text class="count">共 {{ mistakes.length }} 题</text>
        </view>

        <view class="filter-bar">
            <view class="filter-item" :class="{ active: currentFilter === 'all' }" @click="currentFilter = 'all'">全部</view>
            <view class="filter-item" :class="{ active: currentFilter === 'data_analysis' }" @click="currentFilter = 'data_analysis'">资料</view>
            <view class="filter-item" :class="{ active: currentFilter === 'quantitative' }" @click="currentFilter = 'quantitative'">数量</view>
            <view class="filter-item" :class="{ active: currentFilter === 'judgment' }" @click="currentFilter = 'judgment'">判断</view>
            <view class="filter-item" :class="{ active: currentFilter === 'language' }" @click="currentFilter = 'language'">言语</view>
        </view>

        <scroll-view class="mistake-list" scroll-y>
            <view v-for="(item, index) in filteredMistakes" :key="index" class="mistake-card card">
                <view class="mistake-header">
                    <view class="category-tag" :style="{ background: getCategoryColor(item.category) }">{{ getCategoryName(item.category) }}</view>
                    <view class="wrong-count">
                        <text class="fire-icon">🔥</text>
                        <text>错 {{ item.wrongCount }} 次</text>
                    </view>
                </view>

                <view class="question-content">
                    <text class="question-text">{{ item.content }}</text>
                </view>

                <view class="answer-section">
                    <view class="answer-row">
                        <text class="answer-label">你的答案：</text>
                        <text class="user-answer">{{ item.userAnswer }}</text>
                    </view>
                    <view class="answer-row">
                        <text class="answer-label">正确答案：</text>
                        <text class="correct-answer">{{ item.correctAnswer }}</text>
                    </view>
                </view>

                <view class="mistake-actions">
                    <view class="action-btn" @click="viewAnalysis(item)">
                        <text class="action-icon">📖</text>
                        <text>解析</text>
                    </view>
                    <view class="action-btn" @click="askAI(item)">
                        <text class="action-icon">🧚</text>
                        <text>问AI</text>
                    </view>
                    <view class="action-btn" @click="practiceSimilar(item)">
                        <text class="action-icon">📝</text>
                        <text>练同类</text>
                    </view>
                    <view class="action-btn master" :class="{ mastered: item.isMastered }" @click="markMastered(item)">
                        <text class="action-icon">{{ item.isMastered ? '✓' : '✓' }}</text>
                        <text>{{ item.isMastered ? '已掌握' : '标记掌握' }}</text>
                    </view>
                </view>
            </view>

            <view class="empty-tip" v-if="filteredMistakes.length === 0">
                <text class="empty-icon">🎉</text>
                <text class="empty-text">太棒了！没有翻车记录</text>
            </view>
        </scroll-view>

        <view class="practice-btn" @click="practiceMistakes">
            <text>开始错题练习</text>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            currentFilter: 'all',
            mistakes: [
                {
                    id: 1,
                    content: '甲、乙两人分别从A、B两地同时出发相向而行，甲的速度是乙的1.5倍，两人在距中点10千米处相遇，求A、B两地距离。',
                    category: 'quantitative',
                    userAnswer: 'B',
                    correctAnswer: 'C',
                    wrongCount: 3,
                    isMastered: false
                },
                {
                    id: 2,
                    content: '2023年某省GDP为5000亿元，同比增长8%，求2022年该省GDP约为多少？',
                    category: 'data_analysis',
                    userAnswer: '4600',
                    correctAnswer: '4630',
                    wrongCount: 2,
                    isMastered: false
                },
                {
                    id: 3,
                    content: '下列句子中，没有语病的一项是...',
                    category: 'language',
                    userAnswer: 'A',
                    correctAnswer: 'D',
                    wrongCount: 1,
                    isMastered: true
                }
            ]
        };
    },
    computed: {
        filteredMistakes() {
            if (this.currentFilter === 'all') return this.mistakes;
            return this.mistakes.filter(m => m.category === this.currentFilter);
        }
    },
    methods: {
        goBack() {
            uni.navigateBack();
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
        },
        getCategoryColor(cat) {
            const map = {
                'data_analysis': '#6366F1',
                'quantitative': '#8B5CF6',
                'judgment': '#10B981',
                'language': '#F59E0B',
                'common_sense': '#EC4899'
            };
            return map[cat] || '#6B7280';
        },
        viewAnalysis(item) {
            uni.navigateTo({
                url: `/src/pages/question/question?mode=review&id=${item.id}`
            });
        },
        askAI(item) {
            uni.navigateTo({
                url: `/src/pages/ai-chat/ai-chat?questionId=${item.id}&userAnswer=${item.userAnswer}`
            });
        },
        practiceSimilar(item) {
            uni.navigateTo({
                url: `/src/pages/question/question?mode=module&category=${item.category}`
            });
        },
        markMastered(item) {
            item.isMastered = !item.isMastered;
            uni.showToast({
                title: item.isMastered ? '已标记掌握' : '取消掌握标记',
                icon: 'none'
            });
        },
        practiceMistakes() {
            const unmastered = this.mistakes.filter(m => !m.isMastered);
            if (unmastered.length === 0) {
                uni.showToast({ title: '没有未掌握的错题', icon: 'none' });
                return;
            }
            uni.navigateTo({
                url: '/src/pages/question/question?mode=mistake'
            });
        }
    }
};
</script>

<style lang="scss" scoped>
.container {
    min-height: 100vh;
    background: var(--bg-primary);
    display: flex;
    flex-direction: column;
}

.header {
    display: flex;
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
    flex: 1;
    font-size: 36rpx;
    font-weight: 600;
    color: var(--text-primary);
    text-align: center;
}

.count {
    font-size: 26rpx;
    color: var(--text-secondary);
}

.filter-bar {
    display: flex;
    gap: 16rpx;
    padding: 20rpx 30rpx;
    background: var(--bg-secondary);
    border-top: 2rpx solid var(--bg-tertiary);
    overflow-x: auto;
}

.filter-item {
    padding: 12rpx 28rpx;
    background: var(--bg-tertiary);
    border-radius: 30rpx;
    font-size: 26rpx;
    color: var(--text-secondary);
    flex-shrink: 0;
    &.active {
        background: var(--accent-primary);
        color: #FFFFFF;
    }
}

.mistake-list {
    flex: 1;
    padding: 30rpx;
}

.mistake-card {
    margin-bottom: 24rpx;
    padding: 30rpx;
}

.mistake-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.category-tag {
    font-size: 22rpx;
    color: #FFFFFF;
    padding: 6rpx 16rpx;
    border-radius: 8rpx;
}

.wrong-count {
    display: flex;
    align-items: center;
    gap: 8rpx;
    font-size: 24rpx;
    color: var(--accent-danger);
}

.fire-icon {
    font-size: 28rpx;
}

.question-content {
    margin-bottom: 20rpx;
}

.question-text {
    font-size: 30rpx;
    color: var(--text-primary);
    line-height: 1.5;
}

.answer-section {
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    padding: 20rpx;
    margin-bottom: 20rpx;
}

.answer-row {
    display: flex;
    margin-bottom: 12rpx;
    &:last-child {
        margin-bottom: 0;
    }
}

.answer-label {
    font-size: 26rpx;
    color: var(--text-secondary);
    width: 140rpx;
}

.user-answer {
    font-size: 26rpx;
    color: var(--accent-danger);
    font-weight: 500;
}

.correct-answer {
    font-size: 26rpx;
    color: var(--accent-success);
    font-weight: 500;
}

.mistake-actions {
    display: flex;
    justify-content: space-between;
}

.action-btn {
    display: flex;
    align-items: center;
    gap: 8rpx;
    padding: 16rpx 24rpx;
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    font-size: 24rpx;
    color: var(--text-primary);
    &:active {
        opacity: 0.8;
    }
    &.master {
        background: rgba(16, 185, 129, 0.1);
        color: var(--accent-success);
    }
    &.mastered {
        background: var(--accent-success);
        color: #FFFFFF;
    }
}

.action-icon {
    font-size: 28rpx;
}

.empty-tip {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 100rpx 0;
}

.empty-icon {
    font-size: 80rpx;
    margin-bottom: 20rpx;
}

.empty-text {
    font-size: 28rpx;
    color: var(--text-secondary);
}

.practice-btn {
    margin: 20rpx 30rpx 40rpx;
    padding: 28rpx 0;
    background: var(--accent-primary);
    color: #FFFFFF;
    border-radius: var(--radius-md);
    font-size: 30rpx;
    font-weight: 500;
    text-align: center;
    &:active {
        opacity: 0.9;
    }
}
</style>
