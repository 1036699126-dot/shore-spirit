import request from './request';

export const chat = (message, context = []) => {
    return request({
        url: '/api/ai/chat',
        method: 'POST',
        data: { message, context }
    });
};

export const analyzeQuestion = (questionId, userAnswer) => {
    return request({
        url: '/api/ai/analyze',
        method: 'POST',
        data: { questionId, userAnswer }
    });
};

export const getDiagnosis = () => {
    return request({
        url: '/api/ai/diagnosis',
        method: 'GET'
    });
};
