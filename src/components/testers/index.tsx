import React, { useEffect, useState, useRef } from 'react';
import { Select, SelectProps, message } from 'antd';
import request, { apiMap } from '@/server';

interface IProps {
    form?: any;
    formKey?: string;
    width?: number | string;
    platform?: string;
    placeholder?: string;
    mode?: 'multiple' | 'tags';
    defaultValue?: string | string[];
    onChange?: (value: SelectProps['value']) => void;
}

// "A", // 所有组
// "M", // 微生物组
// "R", // 转录组
// "D", // 基因组
// "G", // 基因工程

const Index = ({
    mode,
    defaultValue = '',
    width = '100%',
    platform = 'A',
    placeholder = '请选择人员',
    onChange,
}: IProps) => {
    const randomRef = useRef(Math.random()); // axios请求做了防抖机制，同一个接口请求参数相同且正在请求中时再次调用会被取消
    const [testerList, setTesterList] = useState<SelectProps['options']>([]);
    const [testerValue, setTesterValue] = useState<SelectProps['value']>(defaultValue);

    useEffect(() => {
        getTesterList();
    }, []);

    useEffect(() => {
        setTesterValue(defaultValue);
    }, [defaultValue]);

    // 获取测试人员列表
    const getTesterList = async () => {
        const { status, data, msg }: any = await request.get(
            apiMap.listtester + platform + `?random=${randomRef.current}`
        );
        if (status.value === 200) {
            const arr = data.map((item: any) => {
                return {
                    label: item.tester_name,
                    value: item.tester_id,
                };
            });
            setTesterList(arr);
        } else {
            message.error(msg);
        }
    };

    // 选择事件
    const selectChange = (value: string | string[]) => {
        setTesterValue(value);
        onChange?.(value);
    };
    return (
        <Select
            showSearch
            style={{ width }}
            value={testerValue}
            options={testerList}
            mode={mode || undefined}
            placeholder={placeholder}
            optionFilterProp="label"
            onChange={selectChange}
        />
    );
};
export default Index;
