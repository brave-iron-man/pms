import React, { Fragment, useEffect, useState } from 'react';
import { message, Select, SelectProps } from 'antd';
import request, { apiMap } from '@/server';

interface Props {
    disabled?: boolean;
    value?: SelectProps['value'];
    mode?: 'multiple' | 'tags';
    setLabel?: (value: SelectProps['value']) => void;
    onChange?: (value: SelectProps['value'], info?: ObjType) => void;
    containerStyle?: React.CSSProperties;
}
const Index = ({ disabled, value, onChange, containerStyle, mode, setLabel }: Props) => {
    const [options, setOptions] = useState<SelectProps['options']>([]);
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
                    value: item.id,
                });
            });
        } else {
            message.error(msg);
        }
        setOptions(arr);
    };

    useEffect(() => {
        userListByName();
    }, []);

    return (
        <Select
            showSearch
            value={value}
            disabled={disabled}
            {...(mode ? { mode } : {})}
            optionFilterProp="user_name"
            optionLabelProp="user_name"
            options={options}
            style={containerStyle}
            onChange={(data) => {
                if (mode) {
                    const arr: SelectProps['value'] = [];
                    options?.forEach((item) => {
                        if (data.includes(item.value)) {
                            arr.push(item.user_name);
                        }
                    });
                    setLabel?.(arr);
                    onChange?.(data);
                } else {
                    const item = options?.find((item) => item.value === data);
                    setLabel?.(item?.user_name);
                    onChange?.(data, item);
                }
            }}
            placeholder="请选择用户"
        />
    );
};
export default Index;
