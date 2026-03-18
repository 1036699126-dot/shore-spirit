<template>
    <view class="container">
        <view class="header">
            <text class="back-btn" @click="goBack">‹</text>
            <text class="title">技能详情</text>
            <view class="placeholder"></view>
        </view>

        <scroll-view class="content" scroll-y>
            <view class="skill-header card">
                <view class="skill-tags">
                    <text class="skill-tag" :style="{ background: skill.tagColor }">{{ skill.tag }}</text>
                    <text class="skill-level" :class="skill.level">{{ skill.levelText }}</text>
                </view>
                <text class="skill-title">{{ skill.title }}</text>
                <view class="skill-meta">
                    <text class="meta-item">👁 {{ skill.views }} 浏览</text>
                    <text class="meta-item">⭐ {{ skill.stars }} 收藏</text>
                </view>
            </view>

            <view class="skill-content card">
                <view class="content-section">
                    <view class="section-title">
                        <text class="title-icon">📌</text>
                        <text>核心要点</text>
                    </view>
                    <text class="section-text">{{ skill.keyPoints }}</text>
                </view>

                <view class="content-section">
                    <view class="section-title">
                        <text class="title-icon">📝</text>
                        <text>详细讲解</text>
                    </view>
                    <text class="section-text">{{ skill.content }}</text>
                </view>

                <view class="content-section" v-if="skill.example">
                    <view class="section-title">
                        <text class="title-icon">💡</text>
                        <text>例题演示</text>
                    </view>
                    <view class="example-box">
                        <text class="example-title">例题：</text>
                        <text class="example-content">{{ skill.example.question }}</text>
                        <view class="example-options" v-if="skill.example.options">
                            <text v-for="(opt, idx) in skill.example.options" :key="idx" class="example-option">{{ opt }}</text>
                        </view>
                        <view class="example-answer">
                            <text class="answer-label">答案：</text>
                            <text class="answer-value">{{ skill.example.answer }}</text>
                        </view>
                        <view class="example-analysis">
                            <text class="analysis-label">解析：</text>
                            <text class="analysis-content">{{ skill.example.analysis }}</text>
                        </view>
                    </view>
                </view>

                <view class="content-section">
                    <view class="section-title">
                        <text class="title-icon">⚠️</text>
                        <text>常见误区</text>
                    </view>
                    <view class="mistake-list">
                        <view v-for="(mistake, idx) in skill.mistakes" :key="idx" class="mistake-item">
                            <text class="mistake-dot">•</text>
                            <text class="mistake-text">{{ mistake }}</text>
                        </view>
                    </view>
                </view>

                <view class="content-section">
                    <view class="section-title">
                        <text class="title-icon">🎯</text>
                        <text>练习建议</text>
                    </view>
                    <text class="section-text">{{ skill.practiceTip }}</text>
                </view>
            </view>
        </scroll-view>

        <view class="footer">
            <view class="action-btn star" :class="{ active: isStarred }" @click="toggleStar">
                <text class="btn-icon">{{ isStarred ? '⭐' : '☆' }}</text>
                <text>{{ isStarred ? '已收藏' : '收藏' }}</text>
            </view>
            <view class="action-btn practice" @click="practice">
                <text class="btn-icon">📝</text>
                <text>去练习</text>
            </view>
            <view class="action-btn ai" @click="askAI">
                <text class="btn-icon">🧚</text>
                <text>问AI精灵</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            isStarred: false,
            skill: {
                id: 1,
                title: '增长率速算技巧：截位直除法',
                tag: '计算技巧',
                tagColor: '#6366F1',
                level: 'basic',
                levelText: '入门',
                views: 2340,
                stars: 456,
                keyPoints: '截位直除法是一种快速估算除法结果的方法，核心思想是保留被除数和除数的前几位有效数字进行计算，从而简化运算过程。',
                content: '截位直除法的具体步骤：\n\n1. 确定保留位数：根据选项差距决定保留几位。选项差距大保留2位，差距小保留3位。\n\n2. 截位处理：对被除数和除数同时进行截位。\n\n3. 直除计算：用截位后的数字进行除法运算。\n\n4. 结果判断：根据计算结果选择最接近的选项。\n\n例如：计算 4567 ÷ 123 ≈ ?\n保留2位：46 ÷ 12 ≈ 3.83\n所以结果约为 37 左右',
                example: {
                    question: '2023年某省GDP为5432亿元，同比增长7.8%，求2022年该省GDP约为多少？',
                    options: ['A. 5036亿元', 'B. 5136亿元', 'C. 5236亿元', 'D. 5336亿元'],
                    answer: 'A',
                    analysis: '基期量 = 现期量 ÷ (1 + 增长率) = 5432 ÷ 1.078。使用截位直除：54 ÷ 11 ≈ 4.9，最接近A选项5036。'
                },
                mistakes: [
                    '截位时只截被除数不截除数，导致计算结果偏差',
                    '没有根据选项差距确定保留位数，计算过于精确浪费时间',
                    '忘记考虑数量级，导致结果相差10倍'
                ],
                practiceTip: '建议每天练习10道资料分析计算题，重点练习截位直除法。先从2位截位开始，熟练后再尝试3位截位。'
            }
        };
    },
    onLoad(options) {
        if (options.id) {
            this.loadSkillDetail(options.id);
        }
    },
    methods: {
        loadSkillDetail(id) {
            console.log('加载技能详情:', id);
        },
        goBack() {
            uni.navigateBack();
        },
        toggleStar() {
            this.isStarred = !this.isStarred;
            uni.showToast({
                title: this.isStarred ? '收藏成功' : '取消收藏',
                icon: 'none'
            });
        },
        practice() {
            uni.navigateTo({
                url: `/src/pages/question/question?mode=module&category=data_analysis`
            });
        },
        askAI() {
            uni.navigateTo({
                url: `/src/pages/ai-chat/ai-chat?skill=${this.skill.id}`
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

.content {
    flex: 1;
    padding: 30rpx;
}

.skill-header {
    margin-bottom: 24rpx;
    padding: 30rpx;
}

.skill-tags {
    display: flex;
    gap: 16rpx;
    margin-bottom: 20rpx;
}

.skill-tag {
    font-size: 22rpx;
    color: #FFFFFF;
    padding: 6rpx 16rpx;
    border-radius: 8rpx;
}

.skill-level {
    font-size: 22rpx;
    padding: 6rpx 16rpx;
    border-radius: 8rpx;
    &.basic {
        background: #DBEAFE;
        color: #2563EB;
    }
    &.intermediate {
        background: #FEF3C7;
        color: #D97706;
    }
    &.advanced {
        background: #FEE2E2;
        color: #DC2626;
    }
}

.skill-title {
    font-size: 36rpx;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.4;
    margin-bottom: 20rpx;
    display: block;
}

.skill-meta {
    display: flex;
    gap: 30rpx;
}

.meta-item {
    font-size: 24rpx;
    color: var(--text-secondary);
}

.skill-content {
    padding: 30rpx;
    margin-bottom: 30rpx;
}

.content-section {
    margin-bottom: 40rpx;
    &:last-child {
        margin-bottom: 0;
    }
}

.section-title {
    display: flex;
    align-items: center;
    gap: 12rpx;
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 20rpx;
}

.title-icon {
    font-size: 36rpx;
}

.section-text {
    font-size: 28rpx;
    color: var(--text-secondary);
    line-height: 1.8;
    white-space: pre-line;
}

.example-box {
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    padding: 30rpx;
    border-left: 8rpx solid var(--accent-primary);
}

.example-title {
    font-size: 28rpx;
    font-weight: 600;
    color: var(--text-primary);
    display: block;
    margin-bottom: 12rpx;
}

.example-content {
    font-size: 28rpx;
    color: var(--text-primary);
    line-height: 1.6;
    display: block;
    margin-bottom: 16rpx;
}

.example-options {
    display: flex;
    flex-direction: column;
    gap: 8rpx;
    margin-bottom: 16rpx;
}

.example-option {
    font-size: 26rpx;
    color: var(--text-secondary);
}

.example-answer {
    margin-bottom: 12rpx;
}

.answer-label {
    font-size: 26rpx;
    color: var(--text-secondary);
}

.answer-value {
    font-size: 28rpx;
    color: var(--accent-success);
    font-weight: 600;
}

.analysis-label {
    font-size: 26rpx;
    color: var(--text-secondary);
}

.analysis-content {
    font-size: 28rpx;
    color: var(--text-primary);
    line-height: 1.6;
}

.mistake-list {
    display: flex;
    flex-direction: column;
    gap: 12rpx;
}

.mistake-item {
    display: flex;
    gap: 12rpx;
    padding: 16rpx 20rpx;
    background: rgba(239, 68, 68, 0.05);
    border-radius: var(--radius-md);
}

.mistake-dot {
    font-size: 28rpx;
    color: var(--accent-danger);
}

.mistake-text {
    flex: 1;
    font-size: 26rpx;
    color: var(--text-secondary);
    line-height: 1.5;
}

.footer {
    display: flex;
    gap: 20rpx;
    padding: 20rpx 30rpx 40rpx;
    background: var(--bg-secondary);
    box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.action-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    padding: 24rpx 0;
    border-radius: var(--radius-md);
    font-size: 26rpx;
    font-weight: 500;
    &:active {
        opacity: 0.8;
    }
    &.star {
        background: var(--bg-tertiary);
        color: var(--text-primary);
        &.active {
            background: rgba(245, 158, 11, 0.1);
            color: #F59E0B;
        }
    }
    &.practice {
        background: var(--accent-primary);
        color: #FFFFFF;
    }
    &.ai {
        background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
        color: #FFFFFF;
    }
}

.btn-icon {
    font-size: 32rpx;
}
</style>
