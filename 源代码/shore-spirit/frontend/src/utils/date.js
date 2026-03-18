export const formatDate = (date, format = 'YYYY-MM-DD') => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day);
};

export const getDaysDiff = (date1, date2) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff;
};

export const getTodayStatus = (lastCheckIn) => {
    const today = formatDate(new Date());
    if (!lastCheckIn) return '未开始';
    if (formatDate(lastCheckIn) === today) return '已打卡';
    return '待打卡';
};
