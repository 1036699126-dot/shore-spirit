import Vue from 'vue';
import Vuex from 'vuex';
import user from './modules/user';
import exam from './modules/exam';
import practice from './modules/practice';

Vue.use(Vuex);

export default new Vuex.Store({
    modules: {
        user,
        exam,
        practice
    },
    state: {
        systemInfo: {}
    },
    mutations: {
        SET_SYSTEM_INFO(state, info) {
            state.systemInfo = info;
        }
    },
    actions: {
        initSystem({ commit }) {
            const systemInfo = uni.getSystemInfoSync();
            commit('SET_SYSTEM_INFO', systemInfo);
        }
    }
});
