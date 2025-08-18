import React, { useEffect, useState } from 'react';
import { message, Select, SelectProps } from 'antd';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface Props {
    type: string;
    isTaskCode?: boolean;
    onChange: (code: string, id?: string) => void;
    open: boolean;
    setOpen: (open: boolean) => void;
}
const Index = ({ type, open, setOpen, isTaskCode = true, onChange }: Props) => {
    const [list, setList] = useState<ObjType[]>([]);
    const [value, setValue] = useState<string>('');

    useEffect(() => {
        open && getDelTaskCodeList();
    }, [open]);

    // 开题单列表
    const getDelTaskCodeList = async () => {
        const { data, status, msg } = await request.get(getUrl());
        if (status.value === 200) {
            const arr: ObjType[] = [];
            data.forEach((item: ObjType) => {
                arr.push({
                    label: item.task_code,
                    value: item.task_code,
                    id: item.id,
                });
            });
            setList(arr);
        } else {
            message.error(msg);
        }
    };

    const getUrl = () => {
        // 默认是项目开题和开题待办
        let value = type === 'outsourceProjectProposal' ? 2 : 1;
        let api = type === 'outsourceProjectProposal' ? apiMap.getAllTaskCodeList : apiMap.getDelTaskCodeList;
        return api + value;
    };

    const handleOk = () => {
        if (!value) {
            message.warning('请选择开题单号！');
            return;
        }
        let obj: ObjType = list.find((item) => item.value === value) || {};
        onChange(value, obj.id);
        setOpen(false);
        setValue('');
    };
    const selectChange = (value: string) => {
        setValue(value);
    };
    return (
        <BaseModal
            title="请选择开题单号"
            titleIcon="icon-replace"
            open={open}
            onCancel={() => setOpen(false)}
            onOk={handleOk}
        >
            <div>开题单号</div>
            <Select
                style={{
                    width: '100%',
                    marginTop: 12,
                }}
                options={list}
                placeholder="请选择开题单号"
                onChange={selectChange}
            />
        </BaseModal>
    );
};
export default Index;
