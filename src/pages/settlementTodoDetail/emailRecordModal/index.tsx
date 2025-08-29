import React, { Component } from 'react';
import { Table } from 'antd';
import { BaseModal } from '@/uiComponents';

const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'index',
        width: 80,
        render: (text: number, record: ObjType, index: number) => index + 1,
    },
    {
        title: '时间',
        dataIndex: 'time',
    },
];

interface Props {
    open: boolean;
    setOpen: (value: boolean) => void;
}
const Index = ({ open, setOpen }: Props) => {
    return (
        <BaseModal
            title="邮件发送记录"
            width={800}
            open={open}
            onCancel={() => setOpen(false)}
            onOk={() => setOpen(false)}
        >
            <Table columns={columns} dataSource={[]} pagination={false} />
        </BaseModal>
    );
};
export default Index;
