import React, { Fragment, useEffect, useState } from 'react';
import { message, Select, SelectProps } from 'antd';
import request, { apiMap } from '@/server';

interface Props {
    value?: SelectProps['value'];
    disabled?: boolean;
    mode?: 'multiple' | 'tags';
    isUseId?: boolean; // 老的项目只要用户中文名
    setLabel?: (value: SelectProps['value'] | SelectProps['value'][]) => void; // 获取用户中文名
    setUserInfo?: (value: ObjType | ObjType[]) => void; // 获取用户剩余信息（isUseId为true时获取的是用户名、部门名以及部门id，否则获取的是用户id、部门名以及部门id）
    onChange?: (value: SelectProps['value']) => void;
    callback?: (value: ObjType | ObjType[]) => void; // 不适合使用setUserInfo和setLabel时使用
    containerStyle?: React.CSSProperties;
}
const Index = ({
    value,
    onChange,
    containerStyle,
    mode,
    disabled,
    setLabel,
    setUserInfo,
    callback,
    isUseId = true,
}: Props) => {
    const [options, setOptions] = useState<SelectProps['options']>([]);

    useEffect(() => {
        userListByName();
    }, []);

    const userListByName = async () => {
        const { data, status, msg } = await request.post(apiMap.userListByName + `?random=${Math.random()}`, {
            name: null,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.forEach((item: ObjType) => {
                arr.push({
                    ...item,
                    label: (
                        <Fragment>
                            <div>{item.user_name}</div>
                            <div style={{ fontSize: 12, color: 'rgba(0, 0, 0, 0.6)' }}>{item.dept_name}</div>
                        </Fragment>
                    ),
                    value: isUseId ? item.id : item.user_name,
                });
            });
        } else {
            message.error(msg);
        }
        setOptions(arr);
    };
    return (
        <Select
            showSearch
            value={value}
            {...(mode ? { mode } : {})}
            disabled={disabled}
            optionFilterProp="user_name"
            optionLabelProp="user_name"
            options={options}
            style={containerStyle}
            onChange={(data) => {
                onChange?.(data);
                if (mode) {
                    const userInfo: ObjType[] = [];
                    const arr: SelectProps['value'] = [];
                    options?.forEach((item) => {
                        if (data.includes(item.value)) {
                            arr.push(item.user_name);
                            userInfo.push({
                                user_id: item.id,
                                user_name: item.user_name,
                                dept_name: item.dept_name,
                                dept_id: item.dept_id,
                            });
                        }
                    });
                    setLabel?.(arr);
                    setUserInfo?.(userInfo);
                    callback?.(userInfo);
                } else {
                    const item = options?.find((item) => item.value === data) || {};
                    const userInfo: ObjType = {
                        user_id: item.id,
                        user_name: item.user_name,
                        dept_name: item.dept_name,
                        dept_id: item.dept_id,
                    };
                    setLabel?.(item.user_name);
                    setUserInfo?.(userInfo);
                    callback?.(userInfo);
                }
            }}
            placeholder="请选择用户"
        />
    );
};
export default Index;
