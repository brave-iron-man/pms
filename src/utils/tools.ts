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
export const handleRequestParams = (
  requestParams: ObjType,
  aliasMap: Record<string, string> = {},
  defaultRequestParms: ObjType = {}
) => {
  const params = JSON.parse(JSON.stringify(requestParams));
  for (const m in params) {
    const keys = Object.keys(params[m]);
    keys.forEach((n) => {
      const k = aliasMap[n];
      if (k) {
        params[m][k] = {
          ...params[m][n],
        };
        delete params[m][n];
      }
    });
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
  return params;
};

// 金额数字千分位转换
export const getAmountThousandth = ({
  value,
  defaultVaue = "0.00",
  isDefaultValue = true,
}: ObjType) => {
  if (!isDefaultValue && !value) return value;
  const [start, end] = `${value || defaultVaue}`.split(".") || [];
  const v = `${start}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return end ? `${v}.${end}` : `${v}.00`;
  // return end ? `${v}.${end}` : `${v.includes(',') ? v : Number(v) || defaultVaue}`;
};

// 数量千分位转换
export const getNumThousandth = ({
  value,
  defaultVaue = 0,
  isDefaultValue = true,
}: ObjType) => {
  if (!isDefaultValue && !value) return value;
  return `${value || defaultVaue}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const getPermission = (k: string) => {
  // 本地开发环境第一次登录跳转时userStore无值，所以用urlParams
  const urlParams = JSON.parse(
    parseUrlParams(window.location.href)?.userStore || "{}"
  );
  const userStore = getItem("userStore");
  const data = new Set(userStore?.permissions || urlParams?.permissions || []);
  return (
    data.has(k) ||
    userStore?.isAdmin ||
    JSON.parse(urlParams?.isAdmin || "false")
  );
};

export const generateCombinations = (letters: string[]) => {
  const combinations = [];
  for (let i = 0; i < letters.length; i++) {
    for (let j = 0; j < letters.length; j++) {
      if (i !== j) {
        combinations.push(`${letters[i]}/${letters[j]}`);
      }
    }
  }
  return combinations;
};

type XDataSpreadSheetRows = {
  columns?: any[];
  dataSource: any[];
  isHeader?: boolean;
};

export const getXDataSpreadSheetRows = ({
  columns = [], // 当前项目中表格带序号，一定要把序号去掉
  dataSource = [],
  isHeader = true,
}: XDataSpreadSheetRows) => {
  if (!columns.length) return;
  const data: any = {
    rows: {},
  };
  if (isHeader) {
    data.rows[0] = {
      cells: {},
    };
    columns.forEach((item: any, i: number) => {
      data.rows[0].cells[i] = {
        text: item.title,
      };
    });
  }
  dataSource.forEach((item: any, i: number) => {
    const index = isHeader ? i + 1 : i;
    data.rows[index] = {
      cells: {},
    };
    columns.forEach((subItem: any, j: number) => {
      const cellConfig: any = {
        text: item[subItem.dataIndex] ?? "",
      };
      // 如果列配置了editable: false，则设置单元格不可编辑
      if (subItem.editable === false) {
        cellConfig.editable = false;
      }
      data.rows[index].cells[j] = cellConfig;
    });
  });
  return data;
};

interface FormItem {
  label: string;
  name: string;
  value?: string;
}

interface FormListType {
  father: FormItem[];
  mother: FormItem[];
  son: FormItem[];
}

type FormListGroup = Omit<FormListType, "mother">;
export const convertFlatToFormList = (
  flatObject: Record<string, any>
): FormListGroup => {
  const result: FormListGroup = {
    father: [],
    son: [],
  };

  const LABEL_MAP: Record<string, string> = {
    father: "父本",
    son: "子代",
  };

  // 分类存储各类型字段
  const fieldGroups: Record<string, Array<{ name: string; value: any }>> = {
    father: [],
    son: [],
  };

  // 遍历所有字段，按前缀分类
  Object.keys(flatObject).forEach((key) => {
    if (key.startsWith("father")) {
      fieldGroups.father.push({ name: key, value: flatObject[key] });
    } else if (key.startsWith("son")) {
      fieldGroups.son.push({ name: key, value: flatObject[key] });
    }
  });

  // 处理 father 字段
  fieldGroups.father.forEach((item) => {
    const number = item.name.replace("father", "");
    result.father.push({
      label: `${LABEL_MAP.father}${number}`,
      name: item.name,
      value: item.value,
    });
  });

  // 处理 son 字段
  fieldGroups.son.forEach((item) => {
    const number = item.name.replace("son", "");
    result.son.push({
      label: `${LABEL_MAP.son}${number}`,
      name: item.name,
      value: item.value,
    });
  });

  return result;
};

export const convertFlatToFormListStructure = (
  flatObject: Record<string, any>
): FormListType => {
  const result: FormListType = {
    father: [],
    mother: [],
    son: [],
  };

  const LABEL_MAP: Record<string, string> = {
    father: "父本",
    mother: "母本",
    son: "子代",
  };

  // 分类存储各类型字段
  const fieldGroups: Record<string, Array<{ name: string; value: any }>> = {
    father: [],
    mother: [],
    son: [],
  };

  // 遍历所有字段，按前缀分类
  Object.keys(flatObject).forEach((key) => {
    if (key.startsWith("father")) {
      fieldGroups.father.push({ name: key, value: flatObject[key] });
    } else if (key.startsWith("mother")) {
      fieldGroups.mother.push({ name: key, value: flatObject[key] });
    } else if (key.startsWith("son")) {
      fieldGroups.son.push({ name: key, value: flatObject[key] });
    }
  });

  // 处理 father 字段
  fieldGroups.father.forEach((item) => {
    const number = item.name.replace("father", "");
    result.father.push({
      label: `${LABEL_MAP.father}${number}`,
      name: item.name,
      value: item.value,
    });
  });

  // 处理 mother 字段
  fieldGroups.mother.forEach((item) => {
    const number = item.name.replace("mother", "");
    result.mother.push({
      label: `${LABEL_MAP.mother}${number}`,
      name: item.name,
      value: item.value,
    });
  });

  // 处理 son 字段
  fieldGroups.son.forEach((item) => {
    const number = item.name.replace("son", "");
    result.son.push({
      label: `${LABEL_MAP.son}${number}`,
      name: item.name,
      value: item.value,
    });
  });

  return result;
};
