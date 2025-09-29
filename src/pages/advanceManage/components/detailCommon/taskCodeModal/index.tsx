import React, { useEffect, useState, useCallback } from 'react';
import { message, FormInstance, Table } from 'antd';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { columns } from './data';

interface Props {
    form: FormInstance;
    open: boolean;
    setOpen: (open: boolean) => void;
}
const Index = ({ open, setOpen, form }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);

    useEffect(() => {
        open && getAdvanceIPData();
    }, [open]);

    // 获取垫款申请详情
    const getAdvanceIPData = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getAdvanceIPData, {
            // contractCode: ['YF20212876'],
            contractCode: [form.getFieldValue('contract_code')],
        });
        if (status.value !== 200) {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(data.proposalTaskInfo || []);
        setSelectedRowKeys([]);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const handleOk = async () => {
        if (!selectedRows.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        setOpen(false);
        form.setFieldsValue({
            ...form.getFieldsValue(),
            task_code: selectedRows[0].task_code,
        });
    };

    return (
        <BaseModal width={1200} title="开题单列表" open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
            <Table
                style={{ marginTop: '20px' }}
                rowKey="task_code"
                columns={columns}
                loading={loading}
                dataSource={dataSource}
                scroll={{ x: 1200, y: 600 }}
                rowSelection={{
                    type: 'radio',
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                pagination={false}
            />
        </BaseModal>
    );
};
export default Index;
