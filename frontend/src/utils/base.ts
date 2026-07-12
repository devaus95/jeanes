// 统一处理 base 前缀：/blog → /jeanes/blog（base 为空时不变）
const BASE_URL = import.meta.env.BASE_URL || '/';
export const to = (path: string) => BASE_URL === '/' ? path : BASE_URL.replace(/\/$/, '') + path;
