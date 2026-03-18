const BASE_URL = 'http://localhost:3000';

const request = (options) => {
    return new Promise((resolve, reject) => {
        const token = uni.getStorageSync('token');
        uni.request({
            url: `${BASE_URL}${options.url}`,
            method: options.method || 'GET',
            data: options.data || {},
            header: {
                'Content-Type': 'application/json',
                'Authorization': token ? `Bearer ${token}` : ''
            },
            success: (res) => {
                if (res.statusCode === 200) {
                    resolve(res);
                } else if (res.statusCode === 401) {
                    uni.removeStorageSync('token');
                    uni.navigateTo({ url: '/src/pages/index/index' });
                    reject(new Error('登录已过期'));
                } else {
                    reject(new Error(res.data.message || '请求失败'));
                }
            },
            fail: (err) => {
                reject(err);
            }
        });
    });
};

export default request;
