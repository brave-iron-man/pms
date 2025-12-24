export const getTypeAll = ({ page, sub_type, activeKey }: Record<string, any>) => {
    let obj = {};
    // type与sub_type都是按钮类型
    // type: 0-启用、1-变更、2-禁用
    // sub_type: 0-提前启用、1-启用、2-重新启用
    if (page === 'data') {
        // 增值数据-增值活理和预增值管理
        if (activeKey === '-1') {
            obj = { sub_type, type: 0 };
        } else if (activeKey === '0') {
            obj = { sub_type, type: 0 };
        } else if (activeKey === '1') {
            obj = { type: 1 };
        } else {
            obj = { type: 0, sub_type };
        }
    }
    return obj;
};
