export const isFunction = (fn: unknown): boolean => {
  return typeof fn === "function";
};

export const isObject = (obj: unknown): boolean => {
  if (!obj) return false;
  const type = Object.prototype.toString.call(obj).slice(8, -1);
  return type === "Object";
};

export const isArray = (arr: unknown): boolean => {
  return Array.isArray(arr);
};

export const isNumber = (num: unknown): boolean => {
  return typeof num === "number";
};

export const isBoolean = (bol: unknown): boolean => {
  return typeof bol === "boolean";
};

export const isString = (str: unknown): boolean => {
  return typeof str === "string";
};

export const parseUrlParams = (url: string) => {
  try {
    const urlObj = new URL(url);
    const searchParams: any = urlObj.searchParams;
    const params: Record<string, any> = {};

    if (searchParams.keys().length === 0) {
      return params;
    }

    for (const [key, value] of searchParams) {
      params[key] = value;
    }

    return params;
  } catch (err) {
    console.log(err);
  }
};

export const setItem = (key: string, value: any): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    try {
      window.sessionStorage.setItem(
        key,
        typeof value !== "string" ? JSON.stringify(value) : value
      );
      resolve(true);
    } catch (err) {
      reject(err);
    }
  });
};

export const getItem = (key: string) => {
  try {
    const data = window.sessionStorage.getItem(key) || "";
    const reg = /^\{[\s\S]*\}$/;
    if (reg.test(data)) {
      return JSON.parse(data);
    }
    return data;
  } catch (err) {
    console.log(err);
  }
};
