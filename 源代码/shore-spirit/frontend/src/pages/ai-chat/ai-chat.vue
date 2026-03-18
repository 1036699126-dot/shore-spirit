<template>
    <view class="container">
        <view class="header">
            <text class="back-btn" @click="goBack">‹</text>
            <view class="ai-info">
                <view class="ai-avatar">🧚</view>
                <text class="ai-name">上岸精灵</text>
            </view>
            <view class="placeholder"></view>
        </view>

        <scroll-view class="chat-content" scroll-y :scroll-top="scrollTop" ref="chatScroll">
            <view class="welcome-message" v-if="messages.length === 0">
                <view class="welcome-card">
                    <text class="welcome-title">👋 你好，我是上岸精灵！</text>
                    <text class="welcome-text">我可以帮你：</text>
                    <view class="welcome-list">
                        <text class="welcome-item">• 解答题目疑惑</text>
                        <text class="welcome-item">• 分析薄弱知识点</text>
                        <text class="welcome-item">• 提供备考建议</text>
                        <text class="welcome-item">• 讲解解题技巧</text>
                    </view>
                </view>
            </view>

            <view v-for="(msg, index) in messages" :key="index" class="message-item" :class="msg.role">
                <view class="message-avatar" v-if="msg.role === 'assistant'">🧚</view>
                <view class="message-content">
                    <text class="message-text">{{ msg.content }}</text>
                    <view class="message-time">{{ msg.time }}</view>
                </view>
                <view class="message-avatar user" v-if="msg.role === 'user'">👤</view>
            </view>

            <view class="typing-indicator" v-if="isTyping">
                <view class="message-avatar">🧚</view>
                <view class="typing-dots">
                    <view class="dot"></view>
                    <view class="dot"></view>
                    <view class="dot"></view>
                </view>
            </view>
        </scroll-view>

        <view class="quick-questions" v-if="showQuickQuestions">
            <scroll-view scroll-x class="quick-scroll">
                <view class="quick-list">
                    <view v-for="(q, idx) in quickQuestions" :key="idx" class="quick-item" @click="sendQuick(q)">
                        {{ q }}
                    </view>
                </view>
            </scroll-view>
        </view>

        <view class="input-area">
            <view class="input-box">
                <input type="text" v-model="inputMessage" placeholder="输入问题..." confirm-type="send" @confirm="sendMessage" />
                <view class="send-btn" :class="{ active: inputMessage.trim() }" @click="sendMessage">
                    <text>➤</text>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            inputMessage: '',
            messages: [],
            isTyping: false,
            scrollTop: 0,
            showQuickQuestions: true,
            quickQuestions: [
                '这道题怎么解？',
                '资料分析有什么技巧？',
                '如何提高做题速度？',
                '帮我分析薄弱点'
            ],
            questionId: null,
            userAnswer: ''
        };
    },
    onLoad(options) {
        if (options.questionId) {
            this.questionId = options.questionId;
            this.userAnswer = options.userAnswer || '';
            this.initQuestionChat();
        }
    },
    methods: {
        initQuestionChat() {
            this.showQuickQuestions = false;
            const prompt = this.userAnswer 
                ? `这道题的答案我没选对，我选的是${this.userAnswer}，能帮我分析一下吗？`
                : '这道题能帮我讲解一下吗？';
            this.inputMessage = prompt;
        },
        async sendMessage() {
            const message = this.inputMessage.trim();
            if (!message) return;

            this.messages.push({
                role: 'user',
                content: message,
                time: this.getCurrentTime()
            });

            this.inputMessage = '';
            this.showQuickQuestions = false;
            this.scrollToBottom();

            this.isTyping = true;

            setTimeout(() => {
                const reply = this.generateReply(message);
                this.messages.push({
                    role: 'assistant',
                    content: reply,
                    time: this.getCurrentTime()
                });
                this.isTyping = false;
                this.scrollToBottom();
            }, 1500);
        },
        sendQuick(question) {
            this.inputMessage = question;
            this.sendMessage();
        },
        generateReply(message) {
            if (message.includes('技巧')) {
                return '资料分析的核心技巧是：1.先看问题再找数据 2.学会估算，不要精确计算 3.记住常用分数和小数的转换 4.多练习提高数字敏感度。需要我详细讲解哪个技巧吗？';
            }
            if (message.includes('速度')) {
                return '提高做题速度的方法：1.限时训练，逐步压缩时间 2.先做简单题，难题标记后做 3.熟悉常见题型和套路 4.每天坚持刷题保持手感。建议你从资料分析开始练起，这个模块最容易提速！';
            }
            if (message.includes('薄弱') || message.includes('分析')) {
                return '根据你最近的学习数据，我发现你的资料分析还有提升空间，特别是增长率计算部分。建议多练习截位直除法，这个方法能帮你快速估算。数量关系进步明显，继续保持！';
            }
            return '这个问题问得很好！作为你的上岸精灵，我建议你多练习这类题型。需要我推荐一些相关的练习题吗？或者你可以去技能库看看对应的解题技巧~';
        },
        scrollToBottom() {
            setTimeout(() => {
                this.scrollTop = this.messages.length * 1000;
            }, 100);
        },
        getCurrentTime() {
            const now = new Date();
            return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        },
        goBack() {
            uni.navigateBack();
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
    box-shadow: var(--shadow-sm);
}

.back-btn {
    font-size: 48rpx;
    color: var(--text-primary);
    padding: 0 16rpx;
}

.ai-info {
    display: flex;
    align-items: center;
    gap: 16rpx;
}

.ai-avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
}

.ai-name {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
}

.placeholder {
    width: 80rpx;
}

.chat-content {
    flex: 1;
    padding: 30rpx;
}

.welcome-message {
    margin-bottom: 30rpx;
}

.welcome-card {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
    border-radius: var(--radius-lg);
    padding: 40rpx;
    border-left: 8rpx solid var(--accent-primary);
}

.welcome-title {
    font-size: 32rpx;
    font-weight: 600;
    color: var(--text-primary);
    display: block;
    margin-bottom: 20rpx;
}

.welcome-text {
    font-size: 28rpx;
    color: var(--text-secondary);
    display: block;
    margin-bottom: 16rpx;
}

.welcome-list {
    display: flex;
    flex-direction: column;
    gap: 12rpx;
}

.welcome-item {
    font-size: 26rpx;
    color: var(--text-secondary);
}

.message-item {
    display: flex;
    margin-bottom: 30rpx;
    &.user {
        justify-content: flex-end;
        .message-content {
            background: var(--accent-primary);
            color: #FFFFFF;
            border-radius: 24rpx 24rpx 8rpx 24rpx;
        }
        .message-time {
            color: rgba(255, 255, 255, 0.7);
        }
    }
    &.assistant {
        .message-content {
            background: var(--bg-secondary);
            border-radius: 24rpx 24rpx 24rpx 8rpx;
        }
    }
}

.message-avatar {
    width: 72rpx;
    height: 72rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36rpx;
    margin-right: 20rpx;
    flex-shrink: 0;
    &.user {
        background: var(--bg-tertiary);
        margin-right: 0;
        margin-left: 20rpx;
    }
}

.message-content {
    max-width: 70%;
    padding: 24rpx;
    box-shadow: var(--shadow-sm);
}

.message-text {
    font-size: 28rpx;
    line-height: 1.6;
    display: block;
}

.message-time {
    font-size: 20rpx;
    color: var(--text-tertiary);
    margin-top: 12rpx;
    text-align: right;
}

.typing-indicator {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
}

.typing-dots {
    display: flex;
    gap: 12rpx;
    padding: 30rpx;
    background: var(--bg-secondary);
    border-radius: 24rpx;
    box-shadow: var(--shadow-sm);
}

.dot {
    width: 16rpx;
    height: 16rpx;
    border-radius: 50%;
    background: var(--text-tertiary);
    animation: bounce 1.4s infinite ease-in-out;
    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
}

@keyframes bounce {
    0%, 80%, 100% { transform: scale(0.6); }
    40% { transform: scale(1); }
}

.quick-questions {
    padding: 20rpx 30rpx;
    background: var(--bg-secondary);
    border-top: 2rpx solid var(--bg-tertiary);
}

.quick-scroll {
    white-space: nowrap;
}

.quick-list {
    display: flex;
    gap: 16rpx;
}

.quick-item {
    display: inline-block;
    padding: 16rpx 28rpx;
    background: var(--bg-tertiary);
    border-radius: 30rpx;
    font-size: 26rpx;
    color: var(--text-primary);
    white-space: nowrap;
    &:active {
        background: var(--accent-primary);
        color: #FFFFFF;
    }
}

.input-area {
    padding: 20rpx 30rpx 40rpx;
    background: var(--bg-secondary);
    border-top: 2rpx solid var(--bg-tertiary);
}

.input-box {
    display: flex;
    align-items: center;
    gap: 16rpx;
    background: var(--bg-tertiary);
    border-radius: 40rpx;
    padding: 8rpx 8rpx 8rpx 30rpx;
}

.input-box input {
    flex: 1;
    font-size: 28rpx;
    color: var(--text-primary);
    height: 72rpx;
}

.send-btn {
    width: 72rpx;
    height: 72rpx;
    border-radius: 50%;
    background: var(--text-tertiary);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    text {
        font-size: 28rpx;
        color: #FFFFFF;
    }
    &.active {
        background: var(--accent-primary);
    }
}
</style>
