<template>
    <view class="container">
        <view class="header">
            <view class="header-left">
                <text class="back-btn" @click="goBack">‹</text>
                <text class="progress">{{ currentIndex + 1 }} / {{ questions.length }}</text>
            </view>
            <view class="timer">
                <text class="timer-icon">⏱</text>
                <text class="timer-text">{{ formattedTime }}</text>
            </view>
            <text class="submit-btn" @click="submitPaper" v-if="mode !== 'review'">交卷</text>
        </view>

        <view class="progress-bar">
            <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
        </view>

        <swiper class="question-swiper" :current="currentIndex" @change="onSwiperChange">
            <swiper-item v-for="(q, index) in questions" :key="index">
                <scroll-view scroll-y class="question-content">
                    <view class="question-card card">
                        <view class="question-type">{{ getTypeText(q.type) }}</view>
                        <text class="question-text">{{ q.content }}</text>
                    </view>

                    <view class="options-list">
                        <view v-for="(opt, optIndex) in q.options" :key="optIndex" class="option-item" :class="{ 
                            selected: answers[index] === opt.label,
                            correct: showAnswer && opt.label === q.correctAnswer,
                            wrong: showAnswer && answers[index] === opt.label && answers[index] !== q.correctAnswer
                        }" @click="selectOption(opt.label)">
                            <view class="option-label">{{ opt.label }}</view>
                            <text class="option-text">{{ opt.content }}</text>
                        </view>
                    </view>

                    <view class="answer-section" v-if="showAnswer">
                        <view class="answer-header">
                            <text class="answer-title">答案解析</text>
                            <view class="ai-btn" @click="askAI">
                                <text class="ai-icon">🧚</text>
                                <text>问AI精灵</text>
                            </view>
                        </view>
                        <view class="answer-content">
                            <text class="correct-answer">正确答案：{{ q.correctAnswer }}</text>
                            <text class="answer-text">{{ q.explanation || '暂无解析' }}</text>
                        </view>
                    </view>
                </scroll-view>
            </swiper-item>
        </swiper>

        <view class="footer">
            <view class="footer-btn" @click="prevQuestion" :class="{ disabled: currentIndex === 0 }">
                <text>上一题</text>
            </view>
            <view class="footer-btn btn-primary" @click="showAnswer = !showAnswer" v-if="mode === 'review' || practiceMode === 'study'">
                <text>{{ showAnswer ? '隐藏答案' : '查看答案' }}</text>
            </view>
            <view class="footer-btn btn-primary" @click="nextQuestion" v-else>
                <text>{{ isLast ? '完成' : '下一题' }}</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            mode: 'practice',
            practiceMode: 'exam',
            currentIndex: 0,
            questions: [
                {
                    id: 1,
                    type: 'single',
                    content: '2023年广东省GDP比上年增长4.8%，其中第一产业增长4.4%，第二产业增长5.1%，第三产业增长4.7%。请问2023年广东省三大产业中，增长最快的是：',
                    options: [
                        { label: 'A', content: '第一产业' },
                        { label: 'B', content: '第二产业' },
                        { label: 'C', content: '第三产业' },
                        { label: 'D', content: '无法确定' }
                    ],
                    correctAnswer: 'B',
                    explanation: '根据题目数据，第一产业增长4.4%，第二产业增长5.1%，第三产业增长4.7%。比较三个数字，5.1%最大，所以第二产业增长最快。'
                },
                {
                    id: 2,
                    type: 'single',
                    content: '某企业2022年利润为100万元，2023年利润为120万元。请问该企业2023年利润同比增长了多少？',
                    options: [
                        { label: 'A', content: '15%' },
                        { label: 'B', content: '20%' },
                        { label: 'C', content: '25%' },
                        { label: 'D', content: '30%' }
                    ],
                    correctAnswer: 'B',
                    explanation: '同比增长率 = (本期数 - 同期数) / 同期数 × 100% = (120 - 100) / 100 × 100% = 20%。'
                }
            ],
            answers: {},
            showAnswer: false,
            timer: 0,
            timerInterval: null
        };
    },
    computed: {
        isLast() {
            return this.currentIndex === this.questions.length - 1;
        },
        progressPercent() {
            return ((this.currentIndex + 1) / this.questions.length) * 100;
        },
        formattedTime() {
            const minutes = Math.floor(this.timer / 60);
            const seconds = this.timer % 60;
            return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    },
    onLoad(options) {
        this.mode = options.mode || 'practice';
        if (options.mode === 'module') {
            this.loadModuleQuestions(options.category);
        }
        this.startTimer();
    },
    onUnload() {
        this.stopTimer();
    },
    methods: {
        startTimer() {
            this.timerInterval = setInterval(() => {
                this.timer++;
            }, 1000);
        },
        stopTimer() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
            }
        },
        loadModuleQuestions(category) {
            console.log('加载模块题目:', category);
        },
        onSwiperChange(e) {
            this.currentIndex = e.detail.current;
            this.showAnswer = false;
        },
        selectOption(label) {
            if (this.mode === 'review') return;
            this.$set(this.answers, this.currentIndex, label);
        },
        prevQuestion() {
            if (this.currentIndex > 0) {
                this.currentIndex--;
            }
        },
        nextQuestion() {
            if (this.isLast) {
                this.submitPaper();
            } else {
                this.currentIndex++;
            }
        },
        goBack() {
            uni.showModal({
                title: '提示',
                content: '确定要退出吗？进度将不会保存',
                success: (res) => {
                    if (res.confirm) {
                        uni.navigateBack();
                    }
                }
            });
        },
        submitPaper() {
            this.stopTimer();
            uni.showModal({
                title: '交卷确认',
                content: `已答 ${Object.keys(this.answers).length}/${this.questions.length} 题，确定交卷？`,
                success: (res) => {
                    if (res.confirm) {
                        uni.navigateTo({
                            url: '/src/pages/report/report'
                        });
                    } else {
                        this.startTimer();
                    }
                }
            });
        },
        askAI() {
            const q = this.questions[this.currentIndex];
            uni.navigateTo({
                url: `/src/pages/ai-chat/ai-chat?questionId=${q.id}&userAnswer=${this.answers[this.currentIndex] || ''}`
            });
        },
        getTypeText(type) {
            const map = { single: '单选题', multiple: '多选题', judge: '判断题' };
            return map[type] || '单选题';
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

.header-left {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

.back-btn {
    font-size: 48rpx;
    color: var(--text-primary);
    padding: 0 16rpx;
}

.progress {
    font-size: 28rpx;
    color: var(--text-primary);
    font-weight: 500;
}

.timer {
    display: flex;
    align-items: center;
    gap: 8rpx;
    background: var(--bg-tertiary);
    padding: 12rpx 24rpx;
    border-radius: 30rpx;
}

.timer-icon {
    font-size: 24rpx;
}

.timer-text {
    font-size: 26rpx;
    color: var(--text-primary);
    font-weight: 500;
}

.submit-btn {
    font-size: 28rpx;
    color: var(--accent-primary);
    font-weight: 500;
    padding: 12rpx 24rpx;
}

.progress-bar {
    height: 6rpx;
    background: var(--bg-tertiary);
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #6366F1 0%, #8B5CF6 100%);
    transition: width 0.3s ease;
}

.question-swiper {
    flex: 1;
    height: calc(100vh - 200rpx);
}

.question-content {
    height: 100%;
    padding: 30rpx;
}

.question-card {
    margin-bottom: 30rpx;
}

.question-type {
    font-size: 24rpx;
    color: var(--accent-primary);
    background: rgba(99, 102, 241, 0.1);
    padding: 8rpx 20rpx;
    border-radius: 8rpx;
    display: inline-block;
    margin-bottom: 20rpx;
}

.question-text {
    font-size: 32rpx;
    color: var(--text-primary);
    line-height: 1.6;
    display: block;
}

.options-list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    margin-bottom: 30rpx;
}

.option-item {
    display: flex;
    align-items: flex-start;
    gap: 20rpx;
    padding: 30rpx;
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    &:active {
        background: var(--bg-tertiary);
    }
    &.selected {
        background: rgba(99, 102, 241, 0.1);
        .option-label {
            background: var(--accent-primary);
            color: #FFFFFF;
        }
    }
    &.correct {
        background: rgba(16, 185, 129, 0.1);
        .option-label {
            background: var(--accent-success);
            color: #FFFFFF;
        }
    }
    &.wrong {
        background: rgba(239, 68, 68, 0.1);
        .option-label {
            background: var(--accent-danger);
            color: #FFFFFF;
        }
    }
}

.option-label {
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    background: var(--bg-tertiary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26rpx;
    color: var(--text-primary);
    font-weight: 500;
    flex-shrink: 0;
}

.option-text {
    flex: 1;
    font-size: 30rpx;
    color: var(--text-primary);
    line-height: 1.5;
    padding-top: 8rpx;
}

.answer-section {
    background: var(--bg-secondary);
    border-radius: var(--radius-lg);
    padding: 30rpx;
    margin-bottom: 30rpx;
}

.answer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.answer-title {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
}

.ai-btn {
    display: flex;
    align-items: center;
    gap: 8rpx;
    background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
    color: #FFFFFF;
    padding: 12rpx 24rpx;
    border-radius: 30rpx;
    font-size: 24rpx;
}

.ai-icon {
    font-size: 28rpx;
}

.answer-content {
    .correct-answer {
        font-size: 30rpx;
        color: var(--accent-success);
        font-weight: 600;
        margin-bottom: 16rpx;
        display: block;
    }
    .answer-text {
        font-size: 28rpx;
        color: var(--text-secondary);
        line-height: 1.6;
        display: block;
    }
}

.footer {
    display: flex;
    gap: 20rpx;
    padding: 20rpx 30rpx;
    background: var(--bg-secondary);
    box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.footer-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 28rpx 0;
    background: var(--bg-tertiary);
    border-radius: var(--radius-md);
    font-size: 30rpx;
    color: var(--text-primary);
    font-weight: 500;
    &:active {
        opacity: 0.8;
    }
    &.disabled {
        opacity: 0.5;
    }
    &.btn-primary {
        background: var(--accent-primary);
        color: #FFFFFF;
    }
}
</style>
