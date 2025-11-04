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
        open && getAdvanceReceiptData();
    }, [open]);

    // 获取垫款申请详情
    const getAdvanceReceiptData = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getAdvanceReceiptData, {});
        if (status.value !== 200) {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(data.receiptInfo || []);
        setSelectedRowKeys([]);
        setSelectedRows([]);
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
            name_cn: selectedRows[0].customer_name,
            part_b_company: selectedRows[0].part_b_company,
            payment_date: selectedRows[0].payment_date,
            receipt_amount: selectedRows[0].receipt_amount,
            un_verification_amount: selectedRows[0].un_verification_amount,
            receipt_no: selectedRows[0].receipt_no,
            receipt_remark: selectedRows[0].remark,
        });
    };

    return (
        <BaseModal width={1200} title="收款单列表" open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
            <Table
                rowKey="receipt_no"
                columns={columns}
                loading={loading}
                dataSource={dataSource}
                scroll={{ x: 1600, y: 600 }}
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
