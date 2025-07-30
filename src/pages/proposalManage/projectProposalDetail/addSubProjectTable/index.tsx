import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { Table } from 'antd';
import { BaseModal } from '@/uiComponents';
import { columns } from './data';

interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
}
const Index = ({ open, setOpen }: Props, ref: React.Ref<any>) => {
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

    return (
        <BaseModal title="子项目列表" width={1000} open={open} onCancel={() => setOpen(false)}>
            <Table
                columns={columns}
                dataSource={[]}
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
