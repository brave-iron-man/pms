import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { message, Table } from 'antd';
import { BaseModal } from '@/uiComponents';
import { columns } from './data';

interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
    listData: ObjType[];
    setListData: (data: ObjType[]) => void;
}
const Index = ({ open, setOpen, listData, setListData }: Props, ref: React.Ref<any>) => {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);

    useImperativeHandle(ref, () => ({
        data: dataSource,
        setData: setDataSource,
    }));

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const handleOk = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        const arr = dataSource.filter((item: ObjType) => !selectedRowKeys.includes(item.id));
        setOpen(false);
        setDataSource(arr);
        setListData([...selectedRows, ...listData]);
    };

    return (
        <BaseModal title="子项目列表" width={1000} open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
            <Table
                columns={columns}
                dataSource={dataSource}
                pagination={false}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
            />
        </BaseModal>
    );
};
export default forwardRef(Index);
