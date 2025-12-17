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

// 处理请求参数-还原自定义请求字段名（虽然数据库表不同但字段相同，导致表格头只能自定义字段，但请求时要恢复原有字段）
export const handleRequestParams = (requestParams: ObjType, aliasMap: Record<string, string> = {}, defaultRequestParms: ObjType = {}) => {
  const params = JSON.parse(JSON.stringify(requestParams));
  for (const m in params) {
    const keys = Object.keys(params[m]);
    keys.forEach((n) => {
      const k = aliasMap[n];
      if (k) {
        params[m][k] = {
          ...params[m][n]
        };
        delete params[m][n]
      }
    })
    // const n = Object.keys(params[m])[0];
    // const k = aliasMap[n];
    // if (k) {
    //   params[m][k] = {
    //     ...params[m][n]
    //   };
    //   delete params[m][n];
    // }
  }
  // for (const m in defaultRequestParms) {
  //   if (params[m]) {
  //     for (const n in defaultRequestParms[m]) {
  //       if (!params[m][n]) {
  //         params[m][n] = defaultRequestParms[m][n];
  //       }
  //     }
  //   } else {
  //     params[m] = defaultRequestParms[m];
  //   }
  // }
  return params
};


// 金额数字千分位转换
export const getAmountThousandth = ({
  value,
  defaultVaue = '0.00',
  isDefaultValue = true
}: ObjType) => {
  if (!isDefaultValue && !value) return value;
  const [start, end] = `${value || defaultVaue}`.split('.') || [];
  const v = `${start}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return end ? `${v}.${end}` : `${v}.00`;
  // return end ? `${v}.${end}` : `${v.includes(',') ? v : Number(v) || defaultVaue}`;
};

// 数量千分位转换
export const getNumThousandth = ({
  value,
  defaultVaue = 0,
  isDefaultValue = true
}: ObjType) => {
  if (!isDefaultValue && !value) return value;
  return `${value || defaultVaue}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};


export const getPermission = (k: string) => {
  // 本地开发环境第一次登录跳转时userStore无值，所以用urlParams
  const urlParams = JSON.parse(parseUrlParams(window.location.href)?.userStore || '{}');
  const userStore = getItem("userStore");
  const data = new Set(userStore?.permissions || urlParams?.permissions || []);
  return data.has(k) || userStore?.isAdmin || JSON.parse(urlParams?.isAdmin || "false");
};
