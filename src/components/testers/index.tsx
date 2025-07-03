import React, { useEffect, useState, useRef } from 'react';
import { Select, SelectProps, message } from 'antd';
import request, { apiMap } from '@/server';

interface IProps {
    width?: number | string;
    platform?: string;
    placeholder?: string;
    mode?: 'multiple' | 'tags';
}

// "A", // 所有组
// "M", // 微生物组
// "R", // 转录组
// "D", // 基因组
// "G", // 基因工程

const Index = ({
    width = '100%',
    platform = 'A',
    mode = 'tags', // tags, multiple
    placeholder = '请选择人员',
}: IProps) => {
    const randomRef = useRef(Math.random()); // axios请求做了防抖机制，同一个接口请求参数相同且正在请求中时再次调用会被取消
    const [testerList, setTesterList] = useState<SelectProps['options']>([]);

    useEffect(() => {
        getTesterList();
    }, []);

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
    return <Select style={{ width }} options={testerList} mode={mode} placeholder={placeholder} />;
};
export default Index;
