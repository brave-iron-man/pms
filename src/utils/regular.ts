
// 样品名称
export const sampleNameRe = /^((?![_0-9])[a-z0-9_]{1,12}(?<![_]))$/i;

// 大于等于0的整数
export const numRe = /^(0|([1-9]\d*))$/;

// 整数
export const negativeNumRe = /^(-?(0|([1-9]\d*)))$/;


// 带两位小数的数字或大于等于0的整数
export const decimalNumRe = /^((0|([1-9][0-9]*))(\.?|\.[0-9]{0,2}))$/;

// 带两位小数的负数或整数
export const negativeDecimalNumRe = /^(-?(0|([1-9][0-9]*))(\.?|\.[0-9]{0,2}))$/;