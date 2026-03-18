import request from './request';

export const login = (code) => {
    return request({
        url: '/api/auth/login',
        method: 'POST',
        data: { code }
    });
};

export const getUserInfo = () => {
    return request({
        url: '/api/auth/user',
        method: 'GET'
    });
};
