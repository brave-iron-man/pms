import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Input, message, Table } from 'antd';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';

interface IProps {
    value?: string;
    onChange?: (value: string, id?: string) => void;
    disabled?: boolean;
    employee_id: string;
}

const Index: React.FC<IProps> = (props) => {
    const { value, onChange, employee_id, disabled } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [loading, withLoading] = useLoading();

    const column = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            key: 'storage_code',
            width: 120,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            key: 'contract_code',
            width: 150,
        },
        {
            title: '客户单位',
            dataIndex: 'verification_date',
            key: 'verification_date',
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            key: 'customer_name',
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            key: 'sale_name',
            width: 120,
        },
        {
            title: '备注',
            dataIndex: 'remark',
            key: 'remark',
            width: 120,
        },
    ];

    const onSelectChange = useCallback((selectedRowKeys: any, newSelectRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(newSelectRows);
    }, []);

    const openModal = useCallback(() => {
        if (!employee_id) {
            message.warning('销售不能为空！');
            return;
        }
        setOpen(true);
    }, [employee_id]);

    const getStorageList = async () => {
        try {
            const { status, data } = await request.get(apiMap.getStorageCodeInfo, {
                employee_id: 'df8r4b65f75bf92hf75bf120hf72fh85',
            });
            if (status.value === 200) {
                setDataSource(data.sampleOrderList);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleOK = () => {
        onChange?.(selectedRows[0].storage_code, selectedRows[0].id);
        setOpen(false);
    };

    const handleClose = () => {
        setDataSource([]);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    useEffect(() => {
        if (open) {
            withLoading(getStorageList());
        }
    }, [open, employee_id]);

    return (
        <>
            <Input
                value={value}
                placeholder={'请选择核入库单号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined onClick={openModal} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'入库单号'}
                onCancel={() => setOpen(false)}
                onOk={handleOK}
                afterClose={handleClose}
            >
                <Table
                    columns={column}
                    loading={loading}
                    dataSource={dataSource}
                    scroll={{ y: screen.availHeight - 480 }}
                    rowKey={'id'}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                />
            </BaseModal>
        </>
    );
};

export default Index;
