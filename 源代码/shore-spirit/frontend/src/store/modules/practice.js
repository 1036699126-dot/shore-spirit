const state = {
    currentMode: '',
    currentQuestions: [],
    currentIndex: 0,
    answers: {},
    timer: 0,
    isTimerRunning: false
};

const mutations = {
    SET_MODE(state, mode) {
        state.currentMode = mode;
    },
    SET_QUESTIONS(state, questions) {
        state.currentQuestions = questions;
        state.currentIndex = 0;
        state.answers = {};
    },
    SET_ANSWER(state, { index, answer }) {
        state.answers[index] = answer;
    },
    NEXT_QUESTION(state) {
        if (state.currentIndex < state.currentQuestions.length - 1) {
            state.currentIndex++;
        }
    },
    PREV_QUESTION(state) {
        if (state.currentIndex > 0) {
            state.currentIndex--;
        }
    },
    START_TIMER(state) {
        state.isTimerRunning = true;
    },
    STOP_TIMER(state) {
        state.isTimerRunning = false;
    },
    INCREMENT_TIMER(state) {
        if (state.isTimerRunning) {
            state.timer++;
        }
    },
    RESET_PRACTICE(state) {
        state.currentMode = '';
        state.currentQuestions = [];
        state.currentIndex = 0;
        state.answers = {};
        state.timer = 0;
        state.isTimerRunning = false;
    }
};

const actions = {
    async startPractice({ commit }, { mode, params }) {
        commit('SET_MODE', mode);
        try {
            const res = await uni.request({
                url: `/api/practice/${mode}`,
                method: 'POST',
                data: params
            });
            if (res.data.success) {
                commit('SET_QUESTIONS', res.data.questions);
                commit('START_TIMER');
            }
            return res.data;
        } catch (error) {
            console.error('获取题目失败:', error);
            throw error;
        }
    },
    async submitAnswer({ commit, state }, answer) {
        commit('SET_ANSWER', { index: state.currentIndex, answer });
    },
    async submitPaper({ commit, state }) {
        commit('STOP_TIMER');
        try {
            const res = await uni.request({
                url: '/api/practice/submit',
                method: 'POST',
                data: {
                    mode: state.currentMode,
                    answers: state.answers,
                    duration: state.timer
                }
            });
            commit('RESET_PRACTICE');
            return res.data;
        } catch (error) {
            console.error('提交试卷失败:', error);
            throw error;
        }
    }
};

const getters = {
    currentQuestion: (state) => {
        return state.currentQuestions[state.currentIndex] || null;
    },
    progress: (state) => {
        if (state.currentQuestions.length === 0) return 0;
        return Math.round((Object.keys(state.answers).length / state.currentQuestions.length) * 100);
    },
    formattedTime: (state) => {
        const minutes = Math.floor(state.timer / 60);
        const seconds = state.timer % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
};

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
};
