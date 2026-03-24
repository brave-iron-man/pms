import React, { useEffect, useState } from 'react';
import { message, Select, SelectProps } from 'antd';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

const getTitle = (isMergeAnalysis?: boolean) => {
    return isMergeAnalysis ? '请选择开题单号' : '请选择历史已删除开题单号';
};
interface Props {
    webOperateType: number;
    open: boolean;
    isOutsource?: boolean;
    isMergeAnalysis?: boolean;
    analyzeTodoType?: number;
    setOpen: (open: boolean) => void;
    onChange: (code: string, id?: string) => void;
}
const Index = ({ webOperateType, analyzeTodoType, isOutsource, open, setOpen, isMergeAnalysis, onChange }: Props) => {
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
        let value =
            webOperateType === 2 ||
            (webOperateType === 3 && analyzeTodoType === 3) ||
            (webOperateType === 4 && isOutsource)
                ? 2
                : 1;
        let api = isMergeAnalysis ? apiMap.getAllTaskCodeList : apiMap.getDelTaskCodeList;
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
            title={getTitle(isMergeAnalysis)}
            titleIcon="icon-replace"
            open={open}
            onCancel={() => setOpen(false)}
            onOk={handleOk}
        >
            <div>开题单号</div>
            <Select
                showSearch
                style={{
                    width: '100%',
                    marginTop: 12,
                }}
                options={list}
                placeholder={getTitle(isMergeAnalysis)}
                onChange={selectChange}
            />
        </BaseModal>
    );
};
export default Index;
