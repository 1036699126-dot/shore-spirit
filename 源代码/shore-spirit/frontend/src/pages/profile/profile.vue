<template>
    <view class="container">
        <view class="header gradient-primary">
            <view class="user-info">
                <view class="avatar">
                    <text v-if="!userInfo.avatarUrl">👤</text>
                    <image v-else :src="userInfo.avatarUrl" mode="aspectFill" />
                </view>
                <view class="user-detail">
                    <text class="nickname">{{ userInfo.nickname || '未登录' }}</text>
                    <text class="exam-type">{{ examTypeText }}</text>
                </view>
            </view>
        </view>

        <view class="exam-info card">
            <view class="info-header">
                <text class="info-title">考试信息</text>
                <text class="edit-btn" @click="editExamInfo">编辑</text>
            </view>
            <view class="info-list">
                <view class="info-item">
                    <text class="info-label">考试类型</text>
                    <text class="info-value">{{ examTypeText }}</text>
                </view>
                <view class="info-item">
                    <text class="info-label">考试日期</text>
                    <text class="info-value">{{ examDateText }}</text>
                </view>
                <view class="info-item">
                    <text class="info-label">剩余天数</text>
                    <text class="info-value highlight">{{ daysLeft }}天</text>
                </view>
            </view>
        </view>

        <view class="stats-grid card">
            <view class="grid-item">
                <text class="grid-value">{{ stats.totalDays }}</text>
                <text class="grid-label">坚持天数</text>
            </view>
            <view class="grid-item">
                <text class="grid-value">{{ stats.totalQuestions }}</text>
                <text class="grid-label">做题总数</text>
            </view>
            <view class="grid-item">
                <text class="grid-value">{{ stats.accuracy }}%</text>
                <text class="grid-label">正确率</text>
            </view>
            <view class="grid-item">
                <text class="grid-value">{{ stats.rank }}%</text>
                <text class="grid-label">击败考生</text>
            </view>
        </view>

        <view class="menu-list card">
            <view class="menu-item" @click="goToMistakes">
                <view class="menu-icon" style="background: #FEE2E2;">🔄</view>
                <text class="menu-text">翻车记录</text>
                <text class="menu-badge" v-if="mistakeCount > 0">{{ mistakeCount }}</text>
                <text class="menu-arrow">›</text>
            </view>
            <view class="menu-item" @click="goToHistory">
                <view class="menu-icon" style="background: #DBEAFE;">📜</view>
                <text class="menu-text">练习历史</text>
                <text class="menu-arrow">›</text>
            </view>
            <view class="menu-item" @click="goToSettings">
                <view class="menu-icon" style="background: #F3E8FF;">⚙️</view>
                <text class="menu-text">设置</text>
                <text class="menu-arrow">›</text>
            </view>
        </view>

        <view class="about">
            <text class="about-text">上岸精灵 v1.0.0</text>
            <text class="about-desc">陪你一起上岸的AI精灵</text>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            userInfo: {
                nickname: '考公小白',
                avatarUrl: '',
                examType: 'guangdong_civil',
                examDate: '2026-03-15'
            },
            stats: {
                totalDays: 45,
                totalQuestions: 1250,
                accuracy: 76,
                rank: 68
            },
            mistakeCount: 12
        };
    },
    computed: {
        examTypeText() {
            const map = {
                'guangdong_civil': '广东省考',
                'guangdong_institution': '广东事业单位',
                'national_civil': '国考'
            };
            return map[this.userInfo.examType] || '未设置';
        },
        examDateText() {
            return this.userInfo.examDate || '未设置';
        },
        daysLeft() {
            if (!this.userInfo.examDate) return 0;
            const today = new Date();
            const exam = new Date(this.userInfo.examDate);
            const diff = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
            return diff > 0 ? diff : 0;
        }
    },
    methods: {
        editExamInfo() {
            uni.showActionSheet({
                itemList: ['广东省考', '广东事业单位', '国考'],
                success: (res) => {
                    const types = ['guangdong_civil', 'guangdong_institution', 'national_civil'];
                    this.userInfo.examType = types[res.tapIndex];
                }
            });
        },
        goToMistakes() {
            uni.navigateTo({ url: '/src/pages/mistakes/mistakes' });
        },
        goToHistory() {
            uni.showToast({ title: '功能开发中', icon: 'none' });
        },
        goToSettings() {
            uni.showToast({ title: '功能开发中', icon: 'none' });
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
    padding: 80rpx 30rpx 100rpx;
    border-radius: 0 0 40rpx 40rpx;
}

.user-info {
    display: flex;
    align-items: center;
    gap: 24rpx;
}

.avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 60rpx;
    overflow: hidden;
    image {
        width: 100%;
        height: 100%;
    }
}

.user-detail {
    .nickname {
        font-size: 40rpx;
        font-weight: 600;
        color: #FFFFFF;
        display: block;
    }
    .exam-type {
        font-size: 26rpx;
        color: rgba(255, 255, 255, 0.8);
        margin-top: 8rpx;
        display: block;
    }
}

.exam-info {
    margin: -40rpx 30rpx 30rpx;
    position: relative;
    z-index: 1;
}

.info-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;
}

.info-title {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
}

.edit-btn {
    font-size: 26rpx;
    color: var(--accent-primary);
}

.info-list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
}

.info-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.info-label {
    font-size: 28rpx;
    color: var(--text-secondary);
}

.info-value {
    font-size: 28rpx;
    color: var(--text-primary);
    font-weight: 500;
    &.highlight {
        color: var(--accent-primary);
        font-size: 32rpx;
    }
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    margin: 0 30rpx 30rpx;
    padding: 30rpx 20rpx;
}

.grid-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.grid-value {
    font-size: 36rpx;
    font-weight: 700;
    color: var(--accent-primary);
}

.grid-label {
    font-size: 22rpx;
    color: var(--text-secondary);
    margin-top: 8rpx;
}

.menu-list {
    margin: 0 30rpx 30rpx;
}

.menu-item {
    display: flex;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 2rpx solid var(--bg-tertiary);
    &:last-child {
        border-bottom: none;
    }
    &:active {
        opacity: 0.7;
    }
}

.menu-icon {
    width: 64rpx;
    height: 64rpx;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    margin-right: 20rpx;
}

.menu-text {
    flex: 1;
    font-size: 30rpx;
    color: var(--text-primary);
}

.menu-badge {
    background: #EF4444;
    color: #FFFFFF;
    font-size: 22rpx;
    padding: 4rpx 16rpx;
    border-radius: 20rpx;
    margin-right: 16rpx;
}

.menu-arrow {
    font-size: 36rpx;
    color: var(--text-tertiary);
}

.about {
    text-align: center;
    padding: 40rpx 0;
    .about-text {
        font-size: 24rpx;
        color: var(--text-tertiary);
        display: block;
    }
    .about-desc {
        font-size: 22rpx;
        color: var(--text-tertiary);
        margin-top: 8rpx;
        display: block;
    }
}
</style>
