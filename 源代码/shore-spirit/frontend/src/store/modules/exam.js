const state = {
    stats: {
        totalQuestions: 0,
        correctCount: 0,
        wrongCount: 0,
        accuracy: 0,
        streakDays: 0,
        todayStatus: ''
    },
    moduleStats: [],
    shorePower: 0
};

const mutations = {
    SET_STATS(state, stats) {
        state.stats = stats;
    },
    SET_MODULE_STATS(state, modules) {
        state.moduleStats = modules;
    },
    SET_SHORE_POWER(state, power) {
        state.shorePower = power;
    },
    UPDATE_TODAY_STATUS(state, status) {
        state.stats.todayStatus = status;
    }
};

const actions = {
    async fetchStats({ commit }) {
        try {
            const res = await uni.request({
                url: '/api/exam/stats',
                method: 'GET'
            });
            if (res.data.success) {
                commit('SET_STATS', res.data.stats);
                commit('SET_MODULE_STATS', res.data.modules);
                commit('SET_SHORE_POWER', res.data.shorePower);
            }
        } catch (error) {
            console.error('获取统计数据失败:', error);
        }
    }
};

const getters = {
    weakModules: (state) => {
        return state.moduleStats
            .filter(m => m.accuracy < 60)
            .sort((a, b) => a.accuracy - b.accuracy);
    },
    strongModules: (state) => {
        return state.moduleStats
            .filter(m => m.accuracy >= 80)
            .sort((a, b) => b.accuracy - a.accuracy);
    }
};

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
};
