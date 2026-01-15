import React, { Fragment, useEffect, useState } from 'react';
import { message, Select, SelectProps } from 'antd';
import request, { apiMap } from '@/server';

interface Props {
    isRandom?: boolean; // 防止同时使用改组件时相同请求参数会被取消
    value?: SelectProps['value'];
    disabled?: boolean;
    name?: string | null;
    mode?: 'multiple' | 'tags';
    isUseId?: boolean; // 老的项目只要用户中文名
    setUserName?: (value: SelectProps['value'] | SelectProps['value'][]) => void; // 获取用户中文名
    setUserInfo?: (value: ObjType | ObjType[]) => void; // 获取用户信息
    callback?: (value: ObjType | ObjType[]) => void; // 不适合使用setUserInfo时使用
    onChange?: (value: SelectProps['value']) => void;
    containerStyle?: React.CSSProperties;
}
// 根据用户姓名查询用户列表
const Index = ({
    value,
    onChange,
    containerStyle,
    mode,
    disabled,
    setUserName,
    setUserInfo,
    callback,
    name = null,
    isUseId = true,
    isRandom = false,
}: Props) => {
    const [options, setOptions] = useState<SelectProps['options']>([]);

    useEffect(() => {
        userListByName();
    }, []);

    const userListByName = async () => {
        const { data, status, msg } = await request.post(
            apiMap.userListByName + `${isRandom ? '?random=' + Math.random() : ''}`,
            {
                name,
            }
        );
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
            value={options?.length ? value : undefined}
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
                    options?.forEach(({ label, value, ...rest }) => {
                        if (data.includes(value)) {
                            arr.push(rest.user_name);
                            userInfo.push(rest);
                        }
                    });
                    setUserName?.(arr);
                    setUserInfo?.(userInfo);
                    callback?.(userInfo);
                } else {
                    const { label, value, ...rest } = options?.find((item) => item.value === data) || {};
                    setUserName?.(rest.user_name);
                    setUserInfo?.(rest);
                    callback?.(rest);
                }
            }}
            placeholder="请选择用户"
        />
    );
};
export default Index;
