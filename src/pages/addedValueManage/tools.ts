export const getTypeAll = ({ type, isAdvance, activeKey }: Record<string, any>) => {
    let obj = {};
    // sub_type: 0-提前启用、1-启用
    // type: 0-启用、1-变更、2-禁用
    if (type === 'data') {
        // 增值数据-增值活理和预增值管理
        if (activeKey === '-1') {
            obj = { sub_type: 0, type: 0 };
        } else if (activeKey === '0') {
            obj = { sub_type: isAdvance ? 0 : 1, type: 0 };
        } else if (activeKey === '1') {
            obj = { type: 1 };
        } else {
            obj = { type: 0 };
        }
    }
    return obj;
};
