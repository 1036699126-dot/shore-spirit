<template>
    <view class="container">
        <view class="header">
            <text class="title">技能库</text>
            <text class="subtitle">解题技巧与必杀技</text>
        </view>

        <view class="search-bar">
            <view class="search-input">
                <text class="search-icon">🔍</text>
                <input type="text" placeholder="搜索技巧..." v-model="searchKey" />
            </view>
        </view>

        <view class="category-tabs">
            <view v-for="(cat, index) in categories" :key="index" class="tab-item" :class="{ active: currentCat === cat.key }" @click="currentCat = cat.key">
                <text class="tab-icon">{{ cat.icon }}</text>
                <text class="tab-name">{{ cat.name }}</text>
            </view>
        </view>

        <view class="skill-list">
            <view v-for="(skill, index) in filteredSkills" :key="index" class="skill-card card" @click="viewSkill(skill)">
                <view class="skill-header">
                    <view class="skill-tag" :style="{ background: skill.tagColor }">{{ skill.tag }}</view>
                    <text class="skill-level" :class="skill.level">{{ skill.levelText }}</text>
                </view>
                <text class="skill-title">{{ skill.title }}</text>
                <text class="skill-desc">{{ skill.desc }}</text>
                <view class="skill-footer">
                    <view class="skill-stats">
                        <text class="stat">👁 {{ skill.views }}</text>
                        <text class="stat">⭐ {{ skill.stars }}</text>
                    </view>
                    <text class="skill-arrow">›</text>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            searchKey: '',
            currentCat: 'all',
            categories: [
                { name: '全部', icon: '📚', key: 'all' },
                { name: '资料分析', icon: '📊', key: 'data_analysis' },
                { name: '数量关系', icon: '🔢', key: 'quantitative' },
                { name: '判断推理', icon: '🧩', key: 'judgment' },
                { name: '言语理解', icon: '📝', key: 'language' }
            ],
            skills: [
                {
                    id: 1,
                    title: '增长率速算技巧：截位直除法',
                    desc: '掌握截位直除法，资料分析计算速度提升3倍，告别繁琐计算...',
                    tag: '计算技巧',
                    tagColor: '#6366F1',
                    level: 'basic',
                    levelText: '入门',
                    category: 'data_analysis',
                    views: 2340,
                    stars: 456
                },
                {
                    id: 2,
                    title: '十字交叉法解混合增长率',
                    desc: '混合增长率问题不用愁，十字交叉法一招搞定，适用进口出口、城乡等混合场景...',
                    tag: '必杀技',
                    tagColor: '#EF4444',
                    level: 'advanced',
                    levelText: '进阶',
                    category: 'data_analysis',
                    views: 1890,
                    stars: 328
                },
                {
                    id: 3,
                    title: '行程问题：画图法+比例法',
                    desc: '行程问题不再晕，画图理清关系，比例法快速求解，相遇追及都不怕...',
                    tag: '解题方法',
                    tagColor: '#10B981',
                    level: 'intermediate',
                    levelText: '中级',
                    category: 'quantitative',
                    views: 1560,
                    stars: 267
                },
                {
                    id: 4,
                    title: '图形推理：位置规律全总结',
                    desc: '平移、旋转、翻转，位置规律一网打尽，附赠常见陷阱识别...',
                    tag: '规律总结',
                    tagColor: '#F59E0B',
                    level: 'basic',
                    levelText: '入门',
                    category: 'judgment',
                    views: 3120,
                    stars: 589
                },
                {
                    id: 5,
                    title: '逻辑判断：假言命题速解',
                    desc: '如果...那么...只有...才...，假言命题翻译规则+推理规则，5秒出答案...',
                    tag: '必杀技',
                    tagColor: '#EF4444',
                    level: 'advanced',
                    levelText: '进阶',
                    category: 'judgment',
                    views: 2100,
                    stars: 412
                },
                {
                    id: 6,
                    title: '主旨概括：关联词定位法',
                    desc: '但是、因此、总之，抓住关联词，快速锁定主旨句，言语理解不再纠结...',
                    tag: '解题方法',
                    tagColor: '#10B981',
                    level: 'basic',
                    levelText: '入门',
                    category: 'language',
                    views: 2780,
                    stars: 523
                }
            ]
        };
    },
    computed: {
        filteredSkills() {
            let result = this.skills;
            if (this.currentCat !== 'all') {
                result = result.filter(s => s.category === this.currentCat);
            }
            if (this.searchKey) {
                result = result.filter(s => s.title.includes(this.searchKey) || s.desc.includes(this.searchKey));
            }
            return result;
        }
    },
    methods: {
        viewSkill(skill) {
            uni.navigateTo({
                url: `/src/pages/skill-detail/skill-detail?id=${skill.id}`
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
    margin-bottom: 30rpx;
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

.search-bar {
    margin-bottom: 24rpx;
}

.search-input {
    display: flex;
    align-items: center;
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
    padding: 20rpx 24rpx;
    box-shadow: var(--shadow-sm);
    .search-icon {
        font-size: 28rpx;
        margin-right: 16rpx;
    }
    input {
        flex: 1;
        font-size: 28rpx;
        color: var(--text-primary);
    }
}

.category-tabs {
    display: flex;
    gap: 16rpx;
    margin-bottom: 30rpx;
    overflow-x: auto;
    padding-bottom: 8rpx;
}

.tab-item {
    display: flex;
    align-items: center;
    gap: 8rpx;
    padding: 16rpx 24rpx;
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
    flex-shrink: 0;
    &.active {
        background: var(--accent-primary);
        .tab-name {
            color: #FFFFFF;
        }
    }
}

.tab-icon {
    font-size: 28rpx;
}

.tab-name {
    font-size: 26rpx;
    color: var(--text-primary);
}

.skill-list {
    display: flex;
    flex-direction: column;
    gap: 24rpx;
}

.skill-card {
    padding: 30rpx;
    margin: 0;
    &:active {
        transform: scale(0.98);
    }
}

.skill-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16rpx;
}

.skill-tag {
    font-size: 22rpx;
    color: #FFFFFF;
    padding: 6rpx 16rpx;
    border-radius: 8rpx;
}

.skill-level {
    font-size: 22rpx;
    padding: 4rpx 12rpx;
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
    font-size: 30rpx;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 12rpx;
    display: block;
    line-height: 1.4;
}

.skill-desc {
    font-size: 26rpx;
    color: var(--text-secondary);
    line-height: 1.5;
    margin-bottom: 20rpx;
    display: block;
}

.skill-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.skill-stats {
    display: flex;
    gap: 24rpx;
}

.stat {
    font-size: 24rpx;
    color: var(--text-tertiary);
}

.skill-arrow {
    font-size: 36rpx;
    color: var(--text-tertiary);
}
</style>
