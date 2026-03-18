const state = {
    userInfo: null,
    token: null,
    examType: null,
    examDate: null,
    isLogin: false
};

const mutations = {
    SET_USER_INFO(state, userInfo) {
        state.userInfo = userInfo;
        state.isLogin = true;
    },
    SET_TOKEN(state, token) {
        state.token = token;
        uni.setStorageSync('token', token);
    },
    SET_EXAM_TYPE(state, type) {
        state.examType = type;
        uni.setStorageSync('examType', type);
    },
    SET_EXAM_DATE(state, date) {
        state.examDate = date;
        uni.setStorageSync('examDate', date);
    },
    CLEAR_USER(state) {
        state.userInfo = null;
        state.token = null;
        state.isLogin = false;
        uni.removeStorageSync('token');
    }
};

const actions = {
    async login({ commit }, code) {
        try {
            const res = await uni.request({
                url: '/api/auth/login',
                method: 'POST',
                data: { code }
            });
            if (res.data.success) {
                commit('SET_USER_INFO', res.data.userInfo);
                commit('SET_TOKEN', res.data.token);
                return res.data;
            }
        } catch (error) {
            console.error('登录失败:', error);
            throw error;
        }
    },
    async checkLogin({ commit }) {
        const token = uni.getStorageSync('token');
        if (token) {
            commit('SET_TOKEN', token);
            return true;
        }
        return false;
    }
};

const getters = {
    daysToExam: (state) => {
        if (!state.examDate) return 0;
        const today = new Date();
        const exam = new Date(state.examDate);
        const diff = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : 0;
    }
};

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
};
