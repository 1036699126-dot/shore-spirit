import request from './request';

export const getStats = () => {
    return request({
        url: '/api/exam/stats',
        method: 'GET'
    });
};

export const getModuleStats = () => {
    return request({
        url: '/api/exam/modules',
        method: 'GET'
    });
};

export const updateExamInfo = (data) => {
    return request({
        url: '/api/exam/info',
        method: 'POST',
        data
    });
};
