// 带两位小数的数字
export const decimalNumRe = /^((0|([1-9][0-9]*))(\.?|\.[0-9]{0,2}))?$/;

// 样品名称
export const sampleNameRe = /^((?![_0-9])[a-z0-9_]{1,12}(?<![_]))$/i;

// 周期
export const cycleRe = /^(0|([1-9]\d*))$/;

// 带负数和小数的正则
export const negativeDecimalNumRe = /^(-?(0|([1-9][0-9]*))(\.?|\.[0-9]{0,2}))?$/;