import request from './request';

export const getQuestions = (mode, params) => {
    return request({
        url: `/api/practice/${mode}`,
        method: 'POST',
        data: params
    });
};

export const submitAnswer = (data) => {
    return request({
        url: '/api/practice/answer',
        method: 'POST',
        data
    });
};

export const submitPaper = (data) => {
    return request({
        url: '/api/practice/submit',
        method: 'POST',
        data
    });
};

export const getReport = (paperId) => {
    return request({
        url: `/api/practice/report/${paperId}`,
        method: 'GET'
    });
};
